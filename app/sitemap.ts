import type { MetadataRoute } from "next";
import { formations } from "@/data/formations";
import { getSiteUrl } from "@/lib/site-url";

const STATIC_PATHS = [
  "",
  "/formations",
  "/inscription",
  "/a-propos",
  "/contact",
  "/faq",
  "/galerie",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const formationEntries: MetadataRoute.Sitemap = formations.map((f) => ({
    url: `${base}/formations/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...formationEntries];
}
