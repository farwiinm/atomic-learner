import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { PUBLISH_TUTORS_PAGE } from "@/content/flags";
import { SITE_URL } from "@/content/site";
import { publishedSubjects } from "@/content/subjects";

/** Update this date when page content changes. A fixed date is more honest than "now" on every build. */
const SITE_UPDATED = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(SITE_UPDATED);
  const base = SITE_URL;
  const core: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/fees`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...publishedSubjects().map((s) => ({ url: `${base}/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${base}/edexcel-london`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cambridge`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/book-free-trial`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...(PUBLISH_TUTORS_PAGE ? [{ url: `${base}/tutors`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 }] : []),
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];
  const guides: MetadataRoute.Sitemap = [
    { url: `${base}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...articles.map((a) => ({ url: `${base}/resources/${a.slug}`, lastModified: new Date(a.published), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
  return [...core, ...guides];
}
