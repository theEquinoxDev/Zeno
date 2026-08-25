import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "./PageHeader";

// Re-export DocSection so callers can import both from a single path:
// import { DocLayout, DocSection } from "@/components/layout/DocLayout"
export { DocSection } from "./DocSection";

type DocLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

/**
 * Shared shell for long-form doc-style pages: blog posts, /why,
 * /privacy, /terms, /contact.
 *
 * Renders a centred content column with a PageHeader at the top
 * and a navigation footer that links to sibling pages.
 */

const DOC_NAV_LINKS = [
  { label: "Why this exists", href: "/why" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Contact", href: "/contact" },
] as const;

export function DocLayout({ title, subtitle, children }: DocLayoutProps) {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full px-[clamp(28px,6vw,56px)] py-16 md:py-20 space-y-10">
        <PageHeader title={title} subtitle={subtitle} />
        <div className="space-y-10">{children}</div>
      </div>

      <footer className="border-t border-foreground/10 px-[clamp(28px,6vw,56px)] py-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <nav aria-label="Doc pages" className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/25 shrink-0">
              Also
            </span>
            {DOC_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-slate-500 hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/50 hover:text-primary transition-colors shrink-0"
          >
            ← Back to Zeno
          </Link>
        </div>
      </footer>
    </div>
  );
}
