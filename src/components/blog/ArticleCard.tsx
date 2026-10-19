import Link from "next/link";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/content/articles";

type Props = {
  article: Article;
};

export function ArticleCard({ article }: Props) {
  return (
    <SurfaceCard className="p-5 md:p-6">
      <article className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-[0.18em] text-foreground/45">
          <span>{article.author}</span>
          <span className="text-foreground/20">/</span>
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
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
          <p className="text-sm md:text-base text-foreground/55 leading-relaxed">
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
  );
}
