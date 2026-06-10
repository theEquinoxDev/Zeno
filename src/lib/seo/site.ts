export const siteConfig = {
  name: "Zeno",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tryzeno.tech",
  title: "Zeno — Practice Real Codebase Work",
  description:
    "Practice navigating unfamiliar codebases, tracing realistic bugs, and getting review-style feedback in a browser-based engineering simulation.",
  keywords: [
    "Zeno",
    "codebase practice",
    "real world coding practice",
    "debugging practice",
    "code review practice",
    "software engineering simulation",
    "browser coding environment",
    "practice working in existing codebases",
    "open source preparation",
    "junior developer practice",
    "realistic programming tasks",
  ],
  creator: "Aditya",
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
