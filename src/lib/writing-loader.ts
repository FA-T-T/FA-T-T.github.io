import { execFile as execFileCallback } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import type { Loader, LoaderContext } from "astro/loaders";
import { processTypstHtml, slugifyText } from "./typst-html";

const execFile = promisify(execFileCallback);

const LOADER_CACHE_VERSION = "writing-loader:v1";
const MIN_TYPST_VERSION: readonly [number, number, number] = [0, 15, 0];
const FRONTMATTER_EVAL_EXPR =
  "let fm = query(<frontmatter>); if fm.len() > 0 { fm.first().value } else { none }";
const TYPST_CONCURRENCY = 4;

interface TypstBinaryInfo {
  bin: string;
  versionText: string;
}

interface TypstDepsJson {
  inputs?: string[];
}

let cachedTypstInfo: Promise<TypstBinaryInfo> | undefined;

function parseSemver(versionOutput: string): [number, number, number] | null {
  const match = versionOutput.match(/(\d+)\.(\d+)\.(\d+)/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function isVersionAtLeast(
  current: readonly [number, number, number],
  minimum: readonly [number, number, number]
): boolean {
  for (let i = 0; i < 3; i += 1) {
    if (current[i] > minimum[i]) return true;
    if (current[i] < minimum[i]) return false;
  }
  return true;
}

async function resolveTypstBinary(): Promise<TypstBinaryInfo> {
  if (!cachedTypstInfo) {
    cachedTypstInfo = (async () => {
      const candidates = [
        process.env.TYPST_BIN,
        "typst",
        path.join(os.homedir(), ".local", "bin", "typst"),
        path.join(os.homedir(), ".cargo", "bin", "typst")
      ].filter((candidate): candidate is string => Boolean(candidate));

      for (const bin of candidates) {
        try {
          const { stdout } = await execFile(bin, ["--version"], {
            maxBuffer: 1024 * 1024
          });
          const versionText = stdout.trim();
          const parsed = parseSemver(versionText);
          if (parsed && !isVersionAtLeast(parsed, MIN_TYPST_VERSION)) {
            throw new Error(
              `Found "${versionText}" at "${bin}", but native HTML + MathML export requires Typst >= ${MIN_TYPST_VERSION.join(".")}.`
            );
          }
          return { bin, versionText };
        } catch (error) {
          const code = (error as NodeJS.ErrnoException).code;
          if (code === "ENOENT" || code === "EACCES") {
            continue;
          }
          throw error;
        }
      }

      throw new Error(
        `Typst CLI (>= ${MIN_TYPST_VERSION.join(".")}) was not found. Install the official Typst CLI (https://github.com/typst/typst/releases) or set TYPST_BIN to compile .typ content.`
      );
    })();
  }

  return cachedTypstInfo;
}

function stripExperimentalHtmlWarning(stderr: string): string {
  const lines = stderr.split(/\r?\n/);
  const kept: string[] = [];
  let skippingHtmlWarning = false;

  for (const line of lines) {
    if (/^downloading\s+@/i.test(line) || /^\s*\d+(?:\.\d+)?\s*(?:B|KiB|MiB|GiB)\s*\//i.test(line)) {
      continue;
    }
    if (/^warning:\s*html export is under active development/i.test(line)) {
      skippingHtmlWarning = true;
      continue;
    }
    if (skippingHtmlWarning) {
      if (/^\s*=\s*hint:/i.test(line) || line.trim() === "") {
        continue;
      }
      skippingHtmlWarning = false;
    }
    kept.push(line);
  }

  return kept.join("\n").trim();
}

function stripMarkdownFrontmatter(rawContents: string): string {
  return rawContents.replace(/^---[\r\n][\s\S]*?[\r\n]---(?:\r?\n|$)/, "");
}

function cleanFrontmatterValues(raw: Record<string, unknown>): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (value !== null && value !== undefined) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

function toPosixPath(filePath: string): string {
  return filePath.split(path.sep).join("/");
}

function isIgnoredRelativePath(relativePosixPath: string): boolean {
  return relativePosixPath
    .split("/")
    .some((segment) => segment.startsWith(".") || segment.startsWith("_"));
}

function isSupportedWritingFile(relativePosixPath: string): boolean {
  if (isIgnoredRelativePath(relativePosixPath)) return false;
  return relativePosixPath.endsWith(".md") || relativePosixPath.endsWith(".typ");
}

function generateEntryId(relativePosixPath: string, data: Record<string, unknown>): string {
  if (typeof data.slug === "string" && data.slug.trim()) {
    return data.slug.trim();
  }
  const withoutExt = relativePosixPath.replace(/\.(md|typ)$/i, "");
  const segments = withoutExt
    .split("/")
    .map((segment) => slugifyText(segment))
    .join("/");
  return segments.replace(/\/index$/, "") || "index";
}

async function collectWritingFiles(basePath: string, currentDir = basePath): Promise<string[]> {
  if (!existsSync(currentDir)) return [];

  const entries = await fs.readdir(currentDir, { withFileTypes: true });
  const results: string[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name.startsWith("_")) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      const nested = await collectWritingFiles(basePath, fullPath);
      results.push(...nested);
    } else if (entry.isFile() && (entry.name.endsWith(".md") || entry.name.endsWith(".typ"))) {
      results.push(toPosixPath(path.relative(basePath, fullPath)));
    }
  }

  return results.sort((a, b) => a.localeCompare(b));
}

async function computeTypstDigest(
  typstVersion: string,
  entryFilePath: string,
  depPaths: readonly string[]
): Promise<string | null> {
  const hash = createHash("sha256");
  hash.update(LOADER_CACHE_VERSION);
  hash.update("\0");
  hash.update(typstVersion);

  const uniqueFiles = [...new Set([entryFilePath, ...depPaths])].sort();
  for (const file of uniqueFiles) {
    try {
      const data = await fs.readFile(file);
      hash.update("\0");
      hash.update(file);
      hash.update("\0");
      hash.update(data);
    } catch {
      return null;
    }
  }

  return hash.digest("hex");
}

function formatTypstExecError(action: string, relativePath: string, error: unknown): Error {
  const execError = error as { stderr?: string; message?: string };
  const details = stripExperimentalHtmlWarning(execError.stderr ?? "");
  return new Error(
    `Failed to ${action} Typst entry "${relativePath}":\n${details || execError.message || String(error)}`
  );
}

async function compileTypstEntry(
  typstBin: string,
  projectRoot: string,
  filePath: string,
  relativePath: string,
  logger: LoaderContext["logger"]
): Promise<{
  rawHtml: string;
  frontmatter: Record<string, unknown>;
  deps: string[];
}> {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "astro-typst-"));
  const outHtmlPath = path.join(tempDir, "output.html");
  const depsJsonPath = path.join(tempDir, "deps.json");

  try {
    const [compileResult, evalResult] = await Promise.all([
      execFile(
        typstBin,
        [
          "compile",
          "--root",
          projectRoot,
          "--features",
          "html",
          "--format",
          "html",
          "--deps",
          depsJsonPath,
          "--deps-format",
          "json",
          filePath,
          outHtmlPath
        ],
        { cwd: projectRoot, maxBuffer: 16 * 1024 * 1024 }
      ).catch((error) => {
        throw formatTypstExecError("compile", relativePath, error);
      }),
      execFile(
        typstBin,
        [
          "eval",
          "--root",
          projectRoot,
          "--features",
          "html",
          "--target",
          "html",
          "--format",
          "json",
          FRONTMATTER_EVAL_EXPR,
          "--in",
          filePath
        ],
        { cwd: projectRoot, maxBuffer: 4 * 1024 * 1024 }
      ).catch((error) => {
        throw formatTypstExecError("read metadata from", relativePath, error);
      })
    ]);

    const compileWarnings = stripExperimentalHtmlWarning(compileResult.stderr ?? "");
    if (compileWarnings) {
      logger.warn(`Typst warnings in ${relativePath}:\n${compileWarnings}`);
    }

    const [rawHtml, depsRaw] = await Promise.all([
      fs.readFile(outHtmlPath, "utf-8"),
      fs.readFile(depsJsonPath, "utf-8")
    ]);

    const parsedMeta: unknown = JSON.parse(evalResult.stdout.trim() || "null");
    if (!parsedMeta || typeof parsedMeta !== "object" || Array.isArray(parsedMeta)) {
      throw new Error(
        `Typst entry "${relativePath}" is missing frontmatter metadata. Use \`#show: article.with(title: "...")\` from \`/src/typst/article.typ\` or emit \`#metadata((title: "...")) <frontmatter>\`.`
      );
    }

    const depsJson = JSON.parse(depsRaw) as TypstDepsJson;
    const deps = (depsJson.inputs ?? [])
      .map((inputPath) => path.resolve(projectRoot, inputPath))
      .filter((absPath) => {
        const rel = path.relative(projectRoot, absPath);
        return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
      });

    return {
      rawHtml,
      frontmatter: cleanFrontmatterValues(parsedMeta as Record<string, unknown>),
      deps
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

async function runWithConcurrency<T>(
  items: readonly T[],
  limit: number,
  worker: (item: T) => Promise<void>
): Promise<void> {
  if (items.length === 0) return;
  let nextIndex = 0;
  const workerCount = Math.min(limit, items.length);

  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextIndex < items.length) {
        const current = items[nextIndex];
        nextIndex += 1;
        await worker(current);
      }
    })
  );
}

export interface WritingLoaderOptions {
  base: string;
}

export function writingLoader(options: WritingLoaderOptions): Loader {
  return {
    name: "writing-loader",
    async load({
      config,
      logger,
      meta,
      parseData,
      renderMarkdown,
      store,
      generateDigest,
      watcher
    }: LoaderContext) {
      const projectRoot = fileURLToPath(config.root);
      const baseUrl = new URL(options.base, config.root);
      if (!baseUrl.pathname.endsWith("/")) {
        baseUrl.pathname = `${baseUrl.pathname}/`;
      }
      const basePath = fileURLToPath(baseUrl);

      const fileToIdMap = new Map<string, string>();
      const depToTypstEntries = new Map<string, Set<string>>();
      const watchedDeps = new Set<string>();
      const untouchedEntries = new Set(store.keys());

      function registerTypstDeps(entryFilePath: string, depPaths: readonly string[]): void {
        for (const [depPath, dependents] of depToTypstEntries) {
          dependents.delete(entryFilePath);
          if (dependents.size === 0) {
            depToTypstEntries.delete(depPath);
          }
        }

        for (const depPath of depPaths) {
          if (depPath === entryFilePath) continue;
          let dependents = depToTypstEntries.get(depPath);
          if (!dependents) {
            dependents = new Set();
            depToTypstEntries.set(depPath, dependents);
          }
          dependents.add(entryFilePath);

          if (watcher && !watchedDeps.has(depPath)) {
            watcher.add(depPath);
            watchedDeps.add(depPath);
          }
        }
      }

      function preserveAssetImports(assetImports?: string[], entryFilePath?: string): void {
        if (!assetImports?.length || !entryFilePath) return;
        const extendedStore = store as LoaderContext["store"] & {
          addAssetImports?: (assets: string[], filePath?: string) => void;
        };
        extendedStore.addAssetImports?.(assetImports, entryFilePath);
      }

      async function syncMarkdownFile(relativePosixEntry: string, oldId?: string): Promise<void> {
        const filePath = path.join(basePath, ...relativePosixEntry.split("/"));
        const relativeToRoot = toPosixPath(path.relative(projectRoot, filePath));
        const contents = await fs.readFile(filePath, "utf-8");
        const digest = generateDigest(`${LOADER_CACHE_VERSION}:md:${contents}`);

        const existingByOldId = oldId ? store.get(oldId) : undefined;
        if (existingByOldId && existingByOldId.digest === digest && existingByOldId.filePath === relativeToRoot) {
          untouchedEntries.delete(oldId!);
          preserveAssetImports(existingByOldId.assetImports, existingByOldId.filePath);
          fileToIdMap.set(filePath, oldId!);
          return;
        }

        const rendered = await renderMarkdown(contents, { fileURL: pathToFileURL(filePath) });
        const rawFrontmatter = (rendered.metadata?.frontmatter ?? {}) as Record<string, unknown>;
        const id = generateEntryId(relativePosixEntry, rawFrontmatter);

        if (oldId && oldId !== id) {
          store.delete(oldId);
        }
        untouchedEntries.delete(id);

        const existingEntry = store.get(id);
        if (existingEntry && existingEntry.digest === digest && existingEntry.filePath === relativeToRoot) {
          preserveAssetImports(existingEntry.assetImports, existingEntry.filePath);
          fileToIdMap.set(filePath, id);
          return;
        }

        if (existingEntry && existingEntry.filePath && existingEntry.filePath !== relativeToRoot) {
          const existingAbsPath = path.resolve(projectRoot, existingEntry.filePath);
          if (existsSync(existingAbsPath)) {
            logger.warn(
              `Duplicate entry id "${id}" found in ${relativeToRoot} (already defined by ${existingEntry.filePath}).`
            );
          }
        }

        const parsedData = await parseData({ id, data: rawFrontmatter, filePath });
        const body = stripMarkdownFrontmatter(contents);
        const imagePaths = rendered.metadata?.imagePaths as string[] | undefined;

        store.set({
          id,
          data: parsedData,
          body,
          filePath: relativeToRoot,
          digest,
          rendered,
          assetImports: imagePaths
        });
        fileToIdMap.set(filePath, id);
      }

      async function syncTypstFile(relativePosixEntry: string, oldId?: string): Promise<void> {
        const filePath = path.join(basePath, ...relativePosixEntry.split("/"));
        const relativeToRoot = toPosixPath(path.relative(projectRoot, filePath));
        const { bin, versionText } = await resolveTypstBinary();

        const metaPathKey = `typst-id:${relativeToRoot}`;
        const cachedId = oldId ?? meta.get(metaPathKey);
        if (cachedId) {
          const existingEntry = store.get(cachedId);
          const storedDepsRaw = meta.get(`typst-deps:${cachedId}`);
          if (existingEntry && existingEntry.filePath === relativeToRoot && storedDepsRaw) {
            try {
              const storedDeps = JSON.parse(storedDepsRaw) as string[];
              const currentDigest = await computeTypstDigest(versionText, filePath, storedDeps);
              if (currentDigest && existingEntry.digest === currentDigest) {
                untouchedEntries.delete(cachedId);
                fileToIdMap.set(filePath, cachedId);
                registerTypstDeps(filePath, storedDeps);
                return;
              }
            } catch {
              // Fall through to full compilation if stored cache metadata is invalid.
            }
          }
        }

        const compiled = await compileTypstEntry(bin, projectRoot, filePath, relativeToRoot, logger);
        const id = generateEntryId(relativePosixEntry, compiled.frontmatter);

        if (cachedId && cachedId !== id) {
          store.delete(cachedId);
          meta.delete(`typst-deps:${cachedId}`);
        }
        untouchedEntries.delete(id);

        const existingEntry = store.get(id);
        if (existingEntry && existingEntry.filePath && existingEntry.filePath !== relativeToRoot) {
          const existingAbsPath = path.resolve(projectRoot, existingEntry.filePath);
          if (existsSync(existingAbsPath)) {
            logger.warn(
              `Duplicate entry id "${id}" found in ${relativeToRoot} (already defined by ${existingEntry.filePath}).`
            );
          }
        }

        const processed = await processTypstHtml(compiled.rawHtml);
        const parsedData = await parseData({ id, data: compiled.frontmatter, filePath });
        const digest =
          (await computeTypstDigest(versionText, filePath, compiled.deps)) ??
          generateDigest(`${LOADER_CACHE_VERSION}:typst:${compiled.rawHtml}`);

        store.set({
          id,
          data: parsedData,
          body: processed.plainText,
          filePath: relativeToRoot,
          digest,
          rendered: {
            html: processed.html,
            metadata: {
              headings: processed.headings,
              frontmatter: parsedData
            }
          }
        });

        meta.set(metaPathKey, id);
        meta.set(`typst-deps:${id}`, JSON.stringify(compiled.deps));
        fileToIdMap.set(filePath, id);
        registerTypstDeps(filePath, compiled.deps);
      }

      async function syncFile(relativePosixEntry: string, oldId?: string): Promise<void> {
        if (relativePosixEntry.endsWith(".typ")) {
          await syncTypstFile(relativePosixEntry, oldId);
        } else if (relativePosixEntry.endsWith(".md")) {
          await syncMarkdownFile(relativePosixEntry, oldId);
        }
      }

      const files = await collectWritingFiles(basePath);
      const mdFiles = files.filter((file) => file.endsWith(".md"));
      const typFiles = files.filter((file) => file.endsWith(".typ"));

      await runWithConcurrency(mdFiles, 10, (entry) => syncMarkdownFile(entry));
      await runWithConcurrency(typFiles, TYPST_CONCURRENCY, (entry) => syncTypstFile(entry));

      for (const staleId of untouchedEntries) {
        const staleEntry = store.get(staleId);
        if (staleEntry?.filePath) {
          meta.delete(`typst-id:${staleEntry.filePath}`);
        }
        store.delete(staleId);
        meta.delete(`typst-deps:${staleId}`);
      }

      if (!watcher) return;

      watcher.add(basePath);

      const handleChangeOrAdd = async (changedPath: string) => {
        const resolvedPath = path.resolve(changedPath);
        const relFromBase = toPosixPath(path.relative(basePath, resolvedPath));

        if (!relFromBase.startsWith("..") && !path.isAbsolute(relFromBase) && isSupportedWritingFile(relFromBase)) {
          try {
            await syncFile(relFromBase, fileToIdMap.get(resolvedPath));
            logger.info(`Reloaded writing entry ${relFromBase}`);
          } catch (error) {
            logger.error(`Failed to reload ${relFromBase}: ${(error as Error).message}`);
          }
        }

        const dependentTypstFiles = depToTypstEntries.get(resolvedPath);
        if (dependentTypstFiles && dependentTypstFiles.size > 0) {
          for (const depEntryPath of [...dependentTypstFiles]) {
            const depRel = toPosixPath(path.relative(basePath, depEntryPath));
            try {
              await syncTypstFile(depRel, fileToIdMap.get(depEntryPath));
              logger.info(`Recompiled ${depRel} after dependency change`);
            } catch (error) {
              logger.error(`Failed to recompile ${depRel}: ${(error as Error).message}`);
            }
          }
        }
      };

      const handleUnlink = (deletedPath: string) => {
        const resolvedPath = path.resolve(deletedPath);
        const existingId = fileToIdMap.get(resolvedPath);
        if (!existingId) return;

        store.delete(existingId);
        meta.delete(`typst-deps:${existingId}`);
        meta.delete(`typst-id:${toPosixPath(path.relative(projectRoot, resolvedPath))}`);
        fileToIdMap.delete(resolvedPath);
        registerTypstDeps(resolvedPath, []);
        logger.info(`Removed deleted writing entry ${existingId}`);
      };

      watcher.on("change", handleChangeOrAdd);
      watcher.on("add", handleChangeOrAdd);
      watcher.on("unlink", handleUnlink);
    }
  };
}
