import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { serviceSlugs } from "@/content";

const staticPaths = [
  "",
  "/why-us",
  "/our-story",
  "/our-partners",
  "/our-people",
  "/services",
  "/awaed-khair",
  "/contact-us",
  "/request-service",
  "/privacy",
  "/terms",
  "/cookies",
  ...serviceSlugs.map((s) => `/services/${s}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["ar", "en"] as const;
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path.startsWith("/services") ? 0.8 : 0.7,
        alternates: {
          languages: {
            ar: `${siteConfig.url}/ar${path}`,
            en: `${siteConfig.url}/en${path}`,
          },
        },
      });
    }
  }

  return entries;
}
