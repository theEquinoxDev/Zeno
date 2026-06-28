import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "./PageHeader";
import { ThemeToggle } from "./ThemeToggle";

type DocLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

type DocSectionProps = {
  title: string;
  children: ReactNode;
};

const docPages = [
  { label: "Why this exists", href: "/why" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Contact", href: "/contact" },
];

export function DocLayout({ title, subtitle, children }: DocLayoutProps) {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full px-[clamp(28px,6vw,56px)] py-16 md:py-20 space-y-10">
        <PageHeader title={title} subtitle={subtitle} />
        <div className="space-y-10">{children}</div>
      </div>

      <div className="border-t border-foreground/10 px-[clamp(28px,6vw,56px)] py-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/25 shrink-0">
              Also
            </span>
            {docPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="text-xs text-slate-500 hover:text-foreground transition-colors"
              >
                {page.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <ThemeToggle />
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/50 hover:text-primary transition-colors shrink-0"
            >
              ← Back to Zeno
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DocSection({ title, children }: DocSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="space-y-3 text-sm md:text-base text-slate-500 leading-relaxed">
        {children}
      </div>
    </section>
  );
}
