import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout, DocSection } from "@/components/layout/DocLayout";
import { articles, getArticleUrl } from "@/content/articles";
import { formatDate } from "@/lib/utils";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};

  const articleUrl = getArticleUrl(article);

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: article.canonicalPath,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: articleUrl,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const articleUrl = getArticleUrl(article);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
    mainEntityOfPage: articleUrl,
  };

  return (
    <DocLayout
      eyebrow="Dispatch // Article"
      title={article.title}
      subtitle={article.description}
      meta={
        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-slate-500">
          <span>By {article.author}</span>
          <span className="text-foreground/20">/</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
      }
      maxWidth="3xl"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {article.sections.map((section, idx) => (
        <DocSection
          key={section.title}
          index={`0${idx + 1} // Section`}
          title={section.title}
        >
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </DocSection>
      ))}

      {article.externalUrl && (
        <div className="pt-8 mt-12 border-t border-foreground/10">
          <p className="text-sm text-slate-500">
            Originally shared by{" "}
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="text-foreground hover:text-emerald-500 transition-colors font-medium"
            >
              @EquinoxDev
            </a>
            .
          </p>
        </div>
      )}
    </DocLayout>
  );
}
