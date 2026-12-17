import type { MetadataRoute } from "next"
import { profile } from "@/data/portfolio"

// AI assistants and AI search crawlers, named so it's explicit they are welcome to read and summarise the site.
// (OpenAI, Google Gemini / AI Overviews, Anthropic, Perplexity, Apple, Microsoft Copilot via Bing, Common Crawl.)
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // The chat and contact endpoints are for visitors, not crawlers.
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_BOTS, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: "/api/" },
    ],
    sitemap: `${profile.url}/sitemap.xml`,
    host: profile.url,
  }
}
