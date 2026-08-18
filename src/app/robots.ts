import type { MetadataRoute } from "next";
import { siteUrl } from "@/domains/marketing/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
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
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
