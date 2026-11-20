import type { ReactNode } from "react";

export interface DocSectionProps {
  index?: string;
  title: string;
  children: ReactNode;
}

export function DocSection({ index, title, children }: DocSectionProps) {
  return (
    <section className="space-y-3 pt-10 border-t border-foreground/10 first:border-t-0 first:pt-0">
      {index && (
        <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-primary/70 block">
          {index}
        </span>
      )}
      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="space-y-4 text-sm sm:text-base text-foreground/80 leading-[1.8] font-sans">
        {children}
      </div>
    </section>
  );
}
