import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "@data/site";
import { entrySlug, getPublishedEntries } from "@lib/content";

export async function GET(context: APIContext) {
  const [blogEntries, noteEntries] = await Promise.all([
    getPublishedEntries("blog"),
    getPublishedEntries("notes")
  ]);

  const items = [
    ...blogEntries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description || entry.data.deck || entry.data.title,
      pubDate: entry.data.date ?? new Date(0),
      link: `/blog/${entrySlug(entry)}/`
    })),
    ...noteEntries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description || entry.data.deck || entry.data.title,
      pubDate: entry.data.date ?? new Date(0),
      link: `/notes/${entrySlug(entry)}/`
    }))
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${site.title} · 博客与研究笔记`,
    description: site.description,
    site: context.site ?? site.url,
    items,
    customData: `<language>zh-cn</language>`
  });
}
