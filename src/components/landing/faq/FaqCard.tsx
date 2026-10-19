export function FaqCard({ n, q, a }: { n: string; q: string; a: string }) {
  return (
    <div className="group flex flex-col gap-3 py-6 border-t border-foreground/10">
      <span className="font-mono text-[10px] tracking-[0.28em] text-primary/40 uppercase">
        {n}
      </span>
      <p className="text-sm md:text-base font-medium text-foreground leading-snug">
        {q}
      </p>
      <p className="text-sm text-slate-500 leading-relaxed max-w-sm">{a}</p>
    </div>
  );
}
