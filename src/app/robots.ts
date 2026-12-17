import type { MetadataRoute } from "next";
import { siteUrl } from "@/domains/marketing/seo";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/*/child",
          "/*/onboarding",
          "/*/dev",
          "/*/parents/home",
          "/*/parents/now",
          "/*/parents/garden",
          "/*/parents/settings",
          "/*/parents/help",
          "/*/parents/activities",
        ],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/llms.txt", "/en", "/ar", "/ja", "/de"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: ["/", "/llms.txt", "/en", "/ar"],
      },
      {
        userAgent: "PerplexityBot",
        allow: ["/", "/llms.txt", "/en", "/ar"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
