import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { CtaButton } from "@/components/ui/CtaButton";

export { DocSection } from "./DocSection";

const SIBLING_LINKS = [
  { label: "Why this exists", href: "/why" },
  { label: "Founder's note", href: "/note" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export interface DocLayoutProps {
  title: ReactNode;
  subtitle?: string;
  eyebrow?: string;
  meta?: ReactNode;
  maxWidth?: "2xl" | "3xl" | "4xl" | "5xl";
  children: ReactNode;
}

export function DocLayout({
  title,
  subtitle,
  eyebrow,
  meta,
  maxWidth = "3xl",
  children,
}: DocLayoutProps) {
  const widthClasses = {
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    "4xl": "max-w-4xl",
    "5xl": "max-w-5xl",
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-background relative overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(21,104,116,0.06) 1px, transparent 0)",
        backgroundSize: "36px 36px",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] max-w-4xl h-56 bg-[radial-gradient(ellipse_70%_200px_at_50%_0%,rgba(21,104,116,0.12)_0%,rgba(37,106,74,0.03)_50%,transparent_75%)] blur-3xl pointer-events-none z-0"
      />

      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-foreground/10 px-[clamp(20px,5vw,56px)] py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Logo size={26} priority />
          <CtaButton
            href="/"
            label="Back to Zeno"
            variant="outline"
            size="sm"
            showArrow={false}
          />
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full px-[clamp(24px,5vw,56px)] py-14 sm:py-20">
        <div className={`${widthClasses[maxWidth]} mx-auto w-full`}>
          <header className="mb-12">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-primary/70 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>{eyebrow}</span>
              </div>
            )}

            <h1 className="text-3xl sm:text-4xl md:text-[2.65rem] font-semibold tracking-tight text-foreground leading-[1.14] text-balance mb-5">
              {title}
            </h1>

            {subtitle && (
              <p className="text-base sm:text-lg text-slate-500 leading-relaxed font-sans max-w-2xl">
                {subtitle}
              </p>
            )}

            {meta && <div className="mt-5">{meta}</div>}

            <div className="h-px w-full bg-foreground/10 mt-8" />
          </header>

          <div className="space-y-10">{children}</div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-foreground/10 px-[clamp(20px,5vw,56px)] py-8 bg-background/50">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <nav aria-label="Sub-pages" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/30 shrink-0">
              Directory
            </span>
            {SIBLING_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] text-slate-500 hover:text-primary transition-colors tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35 shrink-0">
            Zeno · Navigate real systems
          </div>
        </div>
      </footer>
    </div>
  );
}
