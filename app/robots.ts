import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "CCBot",
          "Google-Extended",
          "Amazonbot",
          "Bytespider",
          "FacebookBot",
        ],
        allow: "/",
      },
    ],
    host: "www.finedetailstory.com",
    sitemap: "https://www.finedetailstory.com/sitemap.xml",
  };
}
