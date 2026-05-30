import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

type DocLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

type DocSectionProps = {
  title: string;
  children: ReactNode;
};

export function DocLayout({ title, subtitle, children }: DocLayoutProps) {
  return (
    <div className="bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-[clamp(28px,6vw,56px)] py-16 md:py-20 space-y-10">
        <PageHeader title={title} subtitle={subtitle} />
        <div className="space-y-10">{children}</div>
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
