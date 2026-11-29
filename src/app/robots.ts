export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search engines and AI answer engines we explicitly welcome, so the site
// can be indexed and cited (Google, Bing/Copilot, ChatGPT, Claude, Perplexity...).
const aiAndSearchBots = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "DuckDuckBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiAndSearchBots, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
