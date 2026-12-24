import type { MetadataRoute } from "next";
import { seoConfig } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: seoConfig.canonicalBase,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${seoConfig.canonicalBase}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${seoConfig.canonicalBase}/specialities`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
