import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "@lib/i18n";

export type WritingCollection = "blog" | "notes";
export type WritingEntry = CollectionEntry<WritingCollection>;

export function entrySlug(entry: WritingEntry): string {
  return entry.data.slug ?? entry.id;
}

export async function getPublishedEntries<C extends WritingCollection>(
  collection: C,
  locale?: Locale
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(
    collection,
    ({ data }) => !data.draft && (!locale || data.lang === locale)
  );
  return entries.sort((a, b) => {
    const left = a.data.date?.getTime() ?? 0;
    const right = b.data.date?.getTime() ?? 0;
    return right - left || a.data.title.localeCompare(b.data.title, locale === "en" ? "en" : "zh-CN");
  });
}

export function estimateReadingMinutes(body?: string): number {
  if (!body) return 1;
  const plain = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$]*\$/g, " ")
    .replace(/[#>*_[\]()!-]/g, " ");
  const cjkChars = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) ?? []).length;
  const latinWords = (plain.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ").match(/[A-Za-z0-9]+/g) ?? []).length;
  const minutes = cjkChars / 350 + latinWords / 220;
  return Math.max(1, Math.round(minutes));
}

export function formatDate(date?: Date, style: "short" | "long" = "short", locale: Locale = "zh"): string {
  if (!date || Number.isNaN(date.getTime())) {
    return locale === "en" ? "Undated" : "未注明日期";
  }
  if (style === "short") {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  if (locale === "en") {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    }).format(date);
  }
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
