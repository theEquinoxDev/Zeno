import { HeroCodebaseGraph } from "./HeroCodebaseGraph";

export function TraceSection() {
  return (
    <section className="relative z-20 px-[clamp(28px,6vw,56px)] py-32 border-t border-foreground/10 bg-background">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-emerald-500">
            <span className="h-1.5 w-1.5 bg-emerald-500" />
            Visual Trace
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
            Trace requests. <br className="hidden sm:inline" />
            Find context instantly.
          </h2>
          <p className="text-sm md:text-base text-slate-500 font-mono tracking-wide leading-relaxed max-w-xl">
            Real codebases are networks of interdependent files. Interact with the graph below to trace how data flows, spot the leak, and commit the secure pattern.
          </p>
        </div>

        <HeroCodebaseGraph />
      </div>
    </section>
  );
}
