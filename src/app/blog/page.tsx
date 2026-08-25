import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleCard } from "@/components/blog/ArticleCard";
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
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </main>
  );
}
