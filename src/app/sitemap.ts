import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { WEDDINGS } from "@/data/weddings";
import { JOURNAL_POSTS } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/portfolio",
    "/experience",
    "/about",
    "/journal",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const weddingRoutes = WEDDINGS.map((w) => ({
    url: `${base}/weddings/${w.slug}`,
    lastModified: new Date(w.date),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const journalRoutes = JOURNAL_POSTS.map((p) => ({
    url: `${base}/journal/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...weddingRoutes, ...journalRoutes];
}
