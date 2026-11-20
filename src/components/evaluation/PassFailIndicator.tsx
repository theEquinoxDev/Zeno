type PassFailIndicatorProps = {
  likelihood: number;
  reasoning: string;
};

type ColorSet = { text: string; bar: string };

function indicatorColors(likelihood: number): ColorSet {
  if (likelihood >= 70) return { text: "text-emerald-500", bar: "bg-emerald-500" };
  if (likelihood >= 40) return { text: "text-amber-400", bar: "bg-amber-400" };
  return { text: "text-rose-400", bar: "bg-rose-400" };
}

function indicatorLabel(likelihood: number): string {
  if (likelihood >= 70) return "Likely pass";
  if (likelihood >= 40) return "Borderline";
  return "Unlikely pass";
}

export function PassFailIndicator({ likelihood, reasoning }: PassFailIndicatorProps) {
  const colors = indicatorColors(likelihood);
  const clamped = Math.min(100, Math.max(0, likelihood));

  return (
    <section className="border border-foreground/10 bg-surface p-5 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          Interview pass likelihood
        </h3>
        <span className={`font-mono text-xs ${colors.text}`}>
          {indicatorLabel(likelihood)}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-foreground/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${colors.bar}`}
            style={{ width: `${clamped}%` }}
          />
        </div>
        <span className={`font-mono text-sm font-semibold tabular-nums ${colors.text}`}>
          {likelihood}%
        </span>
      </div>

      <p className="text-sm leading-6 text-foreground/60 font-sans">{reasoning}</p>
    </section>
  );
}
