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

export const realProjectsArticle: Article = {
  slug: "why-your-coding-knowledge-doesnt-translate-into-real-projects",
  title: "Why Your Coding Knowledge Doesn't Translate Into Real Projects",
  description:
    "A note on why tutorials, practice problems, and greenfield apps still leave a gap when you step into an existing codebase.",
  author: "EquinoxDev",
  publishedAt: "2026-07-12",
  updatedAt: "2026-07-12",
  canonicalPath:
    "/blog/why-your-coding-knowledge-doesnt-translate-into-real-projects",
  externalUrl:
    "https://medium.com/@EquinoxDev/why-your-coding-knowledge-doesnt-translate-into-real-projects-91d1cfe68697?sharedUserId=EquinoxDev",
  sections: [
    {
      title: "Walking Into Unfamiliar Code",
      paragraphs: [
        "I once opened a repo that was fifteen or twenty files deep into folders whose names meant nothing to me. I kept scrolling without really reading, not because the code was impossible, but because nothing connected yet.",
        "I could read every line. I just could not tell how any of it fit together.",
        "That kind of confusion is its own frustration, and sometimes the only thing that makes it tolerable is stepping away for a bit and letting music do the work of not thinking.",
      ],
    },
    {
      title: "Getting It to Run",
      paragraphs: [
        "Before you even get to understanding the code, there is the separate pain of getting the thing to run locally.",
        "The README says one thing, the real setup needs three env variables nobody mentioned, a specific Node version you do not have, and a service running in the background that the original developer assumed everyone would already know about.",
        "I have lost entire evenings to that layer alone. You do not ship anything. You do not even start the actual work. You just fight your own machine until you can reach the starting line.",
      ],
    },
    {
      title: "Confidence Does Not Transfer Cleanly",
      paragraphs: [
        "What makes it weird is that the confidence you have in your own projects does not show up in the same way when you are reading someone else's code.",
        "It can take a long time to notice that asymmetry because, for the longest time, the easy explanation is that you are bad at real engineering.",
        "But the difference is not that simple. When you write your own project, you hold the entire mental model in your head because you built it piece by piece. Every file makes sense because you decided where it goes.",
      ],
    },
    {
      title: "Someone Else's Mental Model",
      paragraphs: [
        "A real codebase does not give you that comfort. You are dropped into the middle of someone else's mental model, and often the model was never written down anywhere.",
        "You have to reverse engineer intent from implementation. You have to guess whether a weird function is a bug, a workaround for an edge case, or just bad code that never got cleaned up.",
        "This is a completely different skill from writing code from scratch, and most people are never explicitly taught how to do it.",
      ],
    },
    {
      title: "Tracing a Bug",
      paragraphs: [
        "I remember tracing a bug through a codebase I did not write and realizing how slow and humbling that process is. There was no dramatic breakthrough, just a lot of opening files that seemed relevant and closing them because they were not.",
        "The unsettling part was not the bug itself. It was how little my previous experience had prepared me for that specific kind of discomfort.",
        "Years of building projects can still feel like starting over when the problem shifts from creating something new to understanding something already alive.",
      ],
    },
    {
      title: "What Tutorials Leave Out",
      paragraphs: [
        "I do not think this means developers are deficient. It says more about how we learn than about the people learning.",
        "Tutorials and courses are built around clean starting points, clear goals, and step-by-step instructions. Even personal projects follow that shape, because you are the one defining the rules.",
        "Real engineering work almost never looks like that. You inherit half-finished systems and decisions that were made for reasons nobody remembers, and you have to figure out the actual problem before you can solve it.",
      ],
    },
    {
      title: "Exposure Is the Missing Skill",
      paragraphs: [
        "That is why the gap is not really about not knowing how to code. It is about not having enough exposure to situations where you must navigate instead of create.",
        "The job is not just building new things. It is reading unfamiliar systems, asking the right questions, and making changes without breaking the parts you did not know were connected.",
        "The strange part is that we are often expected to learn that only after we join a team, while someone is already waiting for us to be productive.",
      ],
    },
    {
      title: "Why It Feels Like You Started Over",
      paragraphs: [
        "That is why so many people walk into their first engineering role feeling like they suddenly became worse at programming.",
        "They did not. They are just encountering a part of software engineering they were never really given the chance to practice.",
        "And once you notice that, the feeling changes. It stops being proof that something is wrong with you and starts looking like a missing kind of experience.",
      ],
    },
  ],
};

export const articles = [exposureArticle, realProjectsArticle];

export function getArticleUrl(article: Article) {
  return absoluteUrl(article.canonicalPath);
}
