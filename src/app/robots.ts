import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/why", "/blog", "/contact", "/privacy", "/terms"],
        disallow: [
          "/dashboard",
          "/issues",
          "/onboarding",
          "/profile",
          "/settings",
          "/submissions",
          "/api",
          "/login",
          "/callback",
        ],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
