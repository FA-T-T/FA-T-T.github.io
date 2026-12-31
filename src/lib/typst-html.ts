import type { MarkdownHeading } from "astro";
import { bundledLanguages, bundledLanguagesAlias, codeToHtml } from "shiki";

const SHIKI_THEMES = {
  light: "github-light",
  dark: "github-dark"
} as const;

const NAMED_HTML_ENTITIES: Record<string, string> = {
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00a0",
  amp: "&"
};

export function unescapeHtml(input: string): string {
  return input.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity: string) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const codePoint = Number.parseInt(entity.slice(2), 16);
      return Number.isNaN(codePoint) ? match : String.fromCodePoint(codePoint);
    }
    if (entity.startsWith("#")) {
      const codePoint = Number.parseInt(entity.slice(1), 10);
      return Number.isNaN(codePoint) ? match : String.fromCodePoint(codePoint);
    }
    return NAMED_HTML_ENTITIES[entity] ?? match;
  });
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

export function slugifyText(value: string): string {
  const normalized = value
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]+/gu, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return normalized || "section";
}

export function extractBodyHtml(fullHtml: string): string {
  const match = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return (match ? match[1] : fullHtml).trim();
}

function resolveShikiLanguage(rawLang: string): string {
  const normalized = rawLang.trim().toLowerCase();
  if (!normalized) return "text";
  if (normalized in bundledLanguages || normalized in bundledLanguagesAlias) {
    return normalized;
  }
  return "text";
}

async function highlightCodeBlocks(html: string): Promise<string> {
  const pattern = /<pre><code(?:\s+data-lang="([^"]*)")?>([\s\S]*?)<\/code><\/pre>/g;
  const matches = [...html.matchAll(pattern)];
  if (matches.length === 0) return html;

  const replacements = await Promise.all(
    matches.map(async (match) => {
      const rawLang = (match[1] ?? "").trim();
      const displayLang = rawLang || "text";
      const shikiLang = resolveShikiLanguage(rawLang);
      const rawCode = unescapeHtml(stripHtmlTags(match[2] ?? ""));

      return codeToHtml(rawCode, {
        lang: shikiLang,
        themes: SHIKI_THEMES,
        defaultColor: false,
        transformers: [
          {
            pre(node) {
              this.addClassToHast(node, "astro-code");
              node.properties["data-language"] = displayLang;
            }
          }
        ]
      });
    })
  );

  let result = "";
  let cursor = 0;
  matches.forEach((match, index) => {
    const start = match.index ?? 0;
    result += html.slice(cursor, start) + replacements[index];
    cursor = start + match[0].length;
  });
  result += html.slice(cursor);
  return result;
}

function processHeadings(html: string): { html: string; headings: MarkdownHeading[] } {
  const usedIds = new Set<string>();
  for (const idMatch of html.matchAll(/\bid=(?:"([^"]+)"|'([^']+)')/gi)) {
    const existingId = idMatch[1] ?? idMatch[2];
    if (existingId) usedIds.add(existingId);
  }

  const headings: MarkdownHeading[] = [];
  const headingPattern = /<h([1-6])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi;

  const processedHtml = html.replace(
    headingPattern,
    (fullMatch, levelStr: string, rawAttrs: string | undefined, innerHtml: string) => {
      const depth = Number(levelStr);
      const attrs = rawAttrs ?? "";
      const text = unescapeHtml(stripHtmlTags(innerHtml)).replace(/\s+/g, " ").trim();
      const existingIdMatch = attrs.match(/\bid=(?:"([^"]+)"|'([^']+)')/i);
      const existingId = existingIdMatch?.[1] ?? existingIdMatch?.[2];

      if (existingId) {
        headings.push({ depth, slug: existingId, text });
        return fullMatch;
      }

      const baseSlug = slugifyText(text);
      let slug = baseSlug;
      let suffix = 1;
      while (usedIds.has(slug)) {
        slug = `${baseSlug}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(slug);
      headings.push({ depth, slug, text });

      return `<h${depth}${attrs} id="${escapeHtmlAttr(slug)}">${innerHtml}</h${depth}>`;
    }
  );

  return { html: processedHtml, headings };
}

function extractPlainText(html: string): string {
  const withoutNonProse = html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<pre[\s\S]*?<\/pre>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<math[\s\S]*?<\/math>/gi, " ");
  return unescapeHtml(withoutNonProse.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

export interface ProcessedTypstHtml {
  html: string;
  headings: MarkdownHeading[];
  plainText: string;
}

export async function processTypstHtml(fullHtml: string): Promise<ProcessedTypstHtml> {
  const bodyHtml = extractBodyHtml(fullHtml);
  const plainText = extractPlainText(bodyHtml);
  const highlightedHtml = await highlightCodeBlocks(bodyHtml);
  const { html, headings } = processHeadings(highlightedHtml);

  return { html, headings, plainText };
}
