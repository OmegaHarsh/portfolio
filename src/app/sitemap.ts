import type { MetadataRoute } from "next"
import { cacheLife } from "next/cache"
import { profile } from "@/data/portfolio"

// Cached so it is prerendered at build time (Cache Components would otherwise render it per request).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache"
  cacheLife("max")

  return [
    {
      url: profile.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
