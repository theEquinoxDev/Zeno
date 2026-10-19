import type { Gain } from "./gainsData";

export function GainCard({ label, description }: Gain) {
  return (
    <div className="py-6 border-t border-foreground/10">
      <h3 className="text-sm font-semibold text-foreground leading-snug tracking-tight mb-1.5">
        {label}
      </h3>
      <p className="text-xs text-slate-500 leading-relaxed font-sans">
        {description}
      </p>
    </div>
  );
}
