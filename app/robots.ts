import type { MetadataRoute } from "next";
import { identity } from "@/site.config";

// Explicitly welcome AI answer-engine / LLM crawlers (GEO/AEO): we *want* to be
// read and cited by ChatGPT, Claude, Perplexity, Google AI, etc. Everything is
// allowed anyway, but being explicit signals intent and guards against blanket
// "block all AI bots" defaults some setups ship with.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Amazonbot",
  "Bytespider",
  "Meta-ExternalAgent",
  "cohere-ai",
  "DuckAssistBot",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${identity.siteUrl}/sitemap.xml`,
    host: identity.siteUrl,
  };
}
