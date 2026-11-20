import type { Metadata } from "next";
import { DocLayout } from "@/components/layout/DocLayout";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { articles } from "@/content/articles";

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
    <DocLayout
      eyebrow="Dispatches // All Articles"
      title={
        <>
          Writing about the gap between{" "}
          <span className="text-primary">learning and real work</span>.
        </>
      }
      subtitle="Notes on codebase confidence, debugging, feedback, and the parts of engineering that tutorials rarely simulate."
      maxWidth="4xl"
    >
      <div className="space-y-5">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </DocLayout>
  );
}
