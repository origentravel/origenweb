import type { MetadataRoute } from "next";
import { getAllExperienceSlugs } from "@/content";
import { locales } from "@/lib/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000";

  const slugs = getAllExperienceSlugs();
  const staticPaths = [
    "",
    "/experiencias",
    "/destinos",
    "/sostenibilidad",
    "/nosotros",
    "/contacto",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : 0.8,
      });
    }

    for (const slug of slugs) {
      entries.push({
        url: `${baseUrl}/${locale}/experiencias/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
  }

  return entries;
}
