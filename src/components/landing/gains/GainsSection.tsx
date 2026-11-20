import { GAINS } from "./gainsData";
import { GainCard } from "./GainCard";

export function GainsSection() {
  return (
    <section className="relative z-20 border-t border-foreground/10 py-24 px-[clamp(28px,6vw,56px)] bg-background overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-start">
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/70">
              <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
              What you&apos;ll gain
            </div>

            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance text-foreground leading-snug">
              The skills that actually{" "}
              <span className="text-primary">get you hired</span>.
            </h2>

            <p className="text-sm text-slate-500 leading-relaxed font-sans max-w-xs">
              Not certificates. Not isolated projects. The instincts
              that let you walk into any codebase and contribute from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {GAINS.map((gain) => (
              <GainCard key={gain.label} {...gain} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
