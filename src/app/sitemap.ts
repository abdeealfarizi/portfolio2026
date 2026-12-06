import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { locales, localeHref } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

// Every page in both languages, each entry pointing at its translation so search engines pair them up.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const posts = await getPosts("id");
  const pages: { path: string; lastModified?: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/feed", priority: 0.7 },
    ...posts.map((p) => ({ path: `/p/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];

  return pages.flatMap(({ path, lastModified, priority }) =>
    locales.map((lang) => ({
      url: `${base}${localeHref(lang, path)}`,
      lastModified,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}${localeHref(l, path)}`])) },
    })),
  );
}
