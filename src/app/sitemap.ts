import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/why", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "monthly" as const },
  {
    path: "/blog/you-do-not-lack-skills-you-lack-exposure",
    priority: 0.75,
    changeFrequency: "yearly" as const,
  },
  {
    path: "/blog/why-your-coding-knowledge-doesnt-translate-into-real-projects",
    priority: 0.75,
    changeFrequency: "yearly" as const,
  },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
