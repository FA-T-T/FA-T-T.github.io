import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "@data/site";
import { entrySlug, getPublishedEntries } from "@lib/content";
import { ui } from "@lib/i18n";

export async function GET(context: APIContext) {
  const [blogEntries, noteEntries] = await Promise.all([
    getPublishedEntries("blog", "en"),
    getPublishedEntries("notes", "en")
  ]);

  const items = [
    ...blogEntries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description || entry.data.deck || entry.data.title,
      pubDate: entry.data.date ?? new Date(0),
      link: `/en/blog/${entrySlug(entry)}/`
    })),
    ...noteEntries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description || entry.data.deck || entry.data.title,
      pubDate: entry.data.date ?? new Date(0),
      link: `/en/notes/${entrySlug(entry)}/`
    }))
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: ui.en.writing.rssTitle,
    description: site.description.en,
    site: context.site ?? site.url,
    items,
    customData: `<language>${ui.en.writing.rssLanguage}</language>`
  });
}
