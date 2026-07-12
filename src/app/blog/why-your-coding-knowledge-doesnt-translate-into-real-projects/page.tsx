import type { Metadata } from "next";
import { DocLayout, DocSection } from "@/components/layout/DocLayout";
import { realProjectsArticle, getArticleUrl } from "@/content/articles";
import { formatDate } from "@/lib/utils";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";

const article = realProjectsArticle;
const articleUrl = getArticleUrl(article);

export const metadata: Metadata = {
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

export default function RealProjectsArticlePage() {
  return (
    <DocLayout title={article.title} subtitle={article.description}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="border-y border-foreground/10 py-4 text-xs font-mono uppercase tracking-[0.18em] text-slate-500">
        <span>Written by {article.author}</span>
        <span className="mx-3 text-foreground/20">/</span>
        <time dateTime={article.publishedAt}>Jul 2026</time>
      </div>

      {article.sections.map((section) => (
        <DocSection key={section.title} title={section.title}>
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