import type { ReactNode } from "react";
import Link from "next/link";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  meta?: ReactNode;
  className?: string;
};

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  meta,
  className,
}: PageHeaderProps) {
  const mergedClassName = ["flex flex-col", className].filter(Boolean).join(" ");

  return (
    <header className={mergedClassName}>
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80 mb-8 hover:text-primary transition-colors"
      >
        Back to Zeno
      </Link>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-500 mb-4">
          {eyebrow}
        </p>
      )}
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-base md:text-lg text-slate-500 leading-relaxed mt-3">
          {subtitle}
        </p>
      )}
      {meta && <div className="mt-6">{meta}</div>}
    </header>
  );
}
