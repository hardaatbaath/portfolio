import type { MetadataRoute } from "next";
import { identity } from "@/site.config";

// Policy: be findable and citable by AI *search / answer* engines (they drive
// traffic and cite you), but opt OUT of AI *training / dataset* crawlers.
// Normal web search (Googlebot, Bingbot, …) is always allowed via "*".

// Search / answer / user-initiated fetch — ALLOW (these index to answer & cite).
const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot", // ChatGPT search index
  "ChatGPT-User", // ChatGPT user-initiated fetch
  "PerplexityBot", // Perplexity search index
  "Perplexity-User", // Perplexity user-initiated fetch
  "Claude-SearchBot", // Claude search index
  "Claude-User", // Claude user-initiated fetch
  "DuckAssistBot", // DuckDuckGo AI answers
  "YouBot", // You.com search/answer
  "Amazonbot", // Alexa answers / indexing
];

// Foundation-model training / dataset collection — DISALLOW.
const AI_TRAINING_CRAWLERS = [
  "GPTBot", // OpenAI model training
  "ClaudeBot", // Anthropic crawl/training
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended", // Gemini training/grounding (does NOT affect Google Search)
  "Applebot-Extended", // Apple AI training (does NOT affect Applebot search)
  "CCBot", // Common Crawl (common training source)
  "Bytespider", // ByteDance training
  "Meta-ExternalAgent", // Meta AI training
  "cohere-ai", // Cohere training
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_SEARCH_CRAWLERS, allow: "/" },
      { userAgent: AI_TRAINING_CRAWLERS, disallow: "/" },
    ],
    sitemap: `${identity.siteUrl}/sitemap.xml`,
    host: identity.siteUrl,
  };
}
