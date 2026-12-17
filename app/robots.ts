import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: "www.finedetailstory.com",
    sitemap: "https://www.finedetailstory.com/sitemap.xml",
  };
}
