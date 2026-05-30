import { absoluteUrl } from "@/lib/seo/site";

export type ArticleSection = {
  title: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  canonicalPath: string;
  externalUrl?: string;
  sections: ArticleSection[];
};

export const exposureArticle: Article = {
  slug: "you-do-not-lack-skills-you-lack-exposure",
  title: "You Do Not Lack Skills. You Lack Exposure",
  description:
    "Why capable developers freeze in unfamiliar codebases and why realistic exposure matters.",
  author: "Aditya",
  publishedAt: "2026-05-01",
  updatedAt: "2026-05-27",
  canonicalPath: "/blog/you-do-not-lack-skills-you-lack-exposure",
  externalUrl: "https://medium.com/@EquinoxDev",
  sections: [
    {
      title: "Introduction",
      paragraphs: [
        "I think a lot of developers quietly carry this feeling that they’re not good enough. Not in an obvious way, but it shows up when they step into something unfamiliar and suddenly everything feels harder than it should.",
        "What makes it confusing is that, on paper, they’ve done everything right. They’ve learned the stack, followed courses, built projects, maybe even explored a few different technologies. There’s effort there. There’s consistency. And yet, when they encounter a real codebase or a problem that isn’t clearly defined, things don’t translate.",
        "That gap is where the doubt creeps in.",
      ],
    },
    {
      title: "The Comfort of Controlled Learning",
      paragraphs: [
        "Most of the way we learn development is within controlled environments. Even when you’re building something on your own, you’re still operating inside a system you understand. You know how the pieces connect because you put them there. You know what each part is supposed to do. When something breaks, it’s usually within a boundary you can reason about.",
        "Over time, you start measuring your ability within that comfort. And it feels like progress, because in that space, it is.",
        "But that space is limited.",
      ],
    },
    {
      title: "The Moment Things Stop Making Sense",
      paragraphs: [
        "The moment you step outside it, things change. You open a codebase you didn’t write. There’s no clear starting point. Files don’t follow patterns you’re used to. Logic is spread across places you wouldn’t expect. You read one part, jump to another, and instead of clarity, you end up with more confusion.",
        "Nothing is explicitly wrong, but nothing is obvious either. And that experience hits harder than it should, because it makes you question everything you thought you understood.",
        "It’s easy to interpret that as a lack of skill. But I don’t think that’s what’s happening.",
      ],
    },
    {
      title: "The Real Problem: Lack of Exposure",
      paragraphs: [
        "What’s missing is exposure.",
        "There’s a difference between knowing how something works and being able to work within something that already exists. Most learning focuses on the first. Real work demands the second.",
        "Actual systems are shaped over time. They reflect decisions made under constraints, trade-offs that aren’t always visible, and patterns that only make sense in context. That context isn’t explained to you. You have to build it gradually by reading, tracing, and sometimes just sitting with confusion long enough for things to click.",
      ],
    },
    {
      title: "Where Real Growth Happens",
      paragraphs: [
        "That process is uncomfortable. You spend more time understanding than building. You’re unsure more often than you’re confident. But that’s also where your thinking starts to change. You move from following steps to figuring things out.",
        "The problem is, most people don’t spend enough time in that phase. They stay within environments where things are predictable. Even when they improve, it’s within a familiar structure. So they get better at executing what they already understand, but not at handling what they don’t.",
      ],
    },
    {
      title: "The Isolation Problem",
      paragraphs: [
        "There’s also the issue of isolation. A lot of learning happens without real feedback. No one reviews your code in a meaningful way. No one challenges your decisions. So you keep going, assuming you’re improving in the right direction.",
        "And sometimes you are. But there are gaps you don’t even notice because nothing is forcing you to confront them.",
        "That’s how you end up with people who have done everything they were supposed to do and still feel stuck when things stop being predictable.",
        "Not because they lack ability, but because they haven’t had enough exposure to situations that require them to adapt.",
      ],
    },
    {
      title: "Why More Learning Doesn’t Fix It",
      paragraphs: [
        "At some point, it becomes clear that more tutorials don’t solve this. More controlled practice doesn’t solve it either. What’s needed is experience with systems that aren’t designed around you.",
        "Situations where you have to slow down, read carefully, and build understanding piece by piece.",
        "Not in a way that overwhelms you, but enough that it feels real.",
      ],
    },
    {
      title: "Where the Shift Happens",
      paragraphs: [
        "Because that’s where the shift happens. Not when everything works as expected, but when it doesn’t, and you stay with it long enough to understand why.",
        "Until that becomes a normal part of how people learn, we’ll keep seeing the same pattern. People who know a lot in theory, but hesitate when they have to apply it outside of a familiar context.",
      ],
    },
  ],
};

export const articles = [exposureArticle];

export function getArticleUrl(article: Article) {
  return absoluteUrl(article.canonicalPath);
}
