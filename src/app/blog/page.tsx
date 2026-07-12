import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { articles } from "@/content/articles";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on codebase confidence, realistic engineering practice, and learning through exposure.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <main className="bg-background min-h-screen text-foreground">
      <div className="max-w-4xl mx-auto px-[clamp(28px,6vw,56px)] py-16 md:py-20 space-y-10">
        <PageHeader
          eyebrow="Blog"
          title="Writing about the gap between learning and real work."
          subtitle="Notes on codebase confidence, debugging, feedback, and the parts of engineering that tutorials rarely simulate."
        />

        <div className="space-y-5">
          {articles.map((article) => (
            <SurfaceCard key={article.slug} className="p-5 md:p-6">
              <article className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-[0.18em] text-slate-500">
                  <span>{article.author}</span>
                  <span className="text-foreground/20">/</span>
                  <time dateTime={article.publishedAt}>May 2026</time>
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                    <Link
                      href={article.canonicalPath}
                      className="transition-colors hover:text-primary"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm md:text-base text-slate-500 leading-relaxed">
                    {article.description}
                  </p>
                </div>
                <Link
                  href={article.canonicalPath}
                  className="inline-block font-mono text-xs uppercase tracking-[0.18em] text-primary/80 transition-colors hover:text-primary"
                >
                  Read article →
                </Link>
              </article>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </main>
  );
}
