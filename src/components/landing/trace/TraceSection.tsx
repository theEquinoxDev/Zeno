import { FileText, GitBranch, Check } from "lucide-react";

export function TraceSection() {
  const cards = [
    {
      fig: "FIG.01",
      title: "Production Environments",
      description:
        "Fully indexed multi-package repositories. Trace routing, state, and database queries across real architectures without local setup.",
      visual: (
        <div className="h-52 w-full bg-surface/15 border-b border-foreground/10 flex items-center justify-center relative overflow-hidden select-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-foreground)/0.03_1px,transparent_1px),linear-gradient(to_bottom,var(--color-foreground)/0.03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          <div className="w-[200px] border border-foreground/10 bg-background/95 p-3.5 shadow-2xl relative z-10 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between mb-3 border-b border-foreground/5 pb-1.5">
              <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500">
                Workspace status
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-primary/10 text-primary border border-primary/20">
                <FileText className="w-4 h-4 shrink-0" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-foreground font-semibold leading-none mb-0.5">
                  src/lib/db.ts
                </span>
                <span className="font-mono text-[8px] text-slate-500">
                  TypeScript / 14 files
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      fig: "FIG.02",
      title: "Pull Request Workflow",
      description:
        "Fix production bugs, manage branch workflows, and submit pull requests designed to mirror real team engineering.",
      visual: (
        <div className="h-52 w-full bg-surface/15 border-b border-foreground/10 flex items-center justify-center relative overflow-hidden select-none">
          <div className="absolute w-56 h-56 rounded-full border border-foreground/5" />
          <div className="absolute w-40 h-40 rounded-full border border-foreground/5" />
          <div className="absolute w-24 h-24 rounded-full border border-foreground/5" />

          <div className="w-[200px] border border-foreground/10 bg-background/95 p-3.5 shadow-2xl relative z-10 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between mb-3 border-b border-foreground/5 pb-1.5">
              <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500">
                Audit pipeline
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            </div>
            <div className="flex items-center justify-around gap-2 my-2">
              <GitBranch className="w-4 h-4 text-slate-400" />
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500/20" />
              </div>
              <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-500">
                <Check className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      fig: "FIG.03",
      title: "Automated Senior Review",
      description:
        "Receive deep audits on approach, edge-case coverage, and architectural conventions before code ever merges.",
      visual: (
        <div className="h-52 w-full bg-surface/15 border-b border-foreground/10 flex items-center justify-center relative overflow-hidden select-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-foreground)/0.03_1px,transparent_1px),linear-gradient(to_bottom,var(--color-foreground)/0.03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          <div className="w-[200px] border border-foreground/10 bg-background/95 shadow-2xl relative z-10 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-foreground/5">
              <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500">
                Review result
              </span>
              <span className="font-mono text-[8px] text-emerald-500 uppercase tracking-wide">
                87 / 100
              </span>
            </div>
            <div className="divide-y divide-foreground/5">
              <div className="px-3.5 py-2">
                <span className="font-mono text-[7px] uppercase tracking-wider text-slate-600 block mb-0.5">
                  Approach verified
                </span>
                <span className="font-mono text-[9px] text-foreground/60 leading-snug block">
                  Token invalidated on session end
                </span>
              </div>
              <div className="px-3.5 py-2">
                <span className="font-mono text-[7px] uppercase tracking-wider text-slate-600 block mb-0.5">
                  Edge case flagged
                </span>
                <span className="font-mono text-[9px] text-secondary/70 leading-snug block">
                  Refresh token path still active
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="platform" className="relative z-20 bg-background border-t border-b border-foreground/10 px-[clamp(28px,6vw,56px)] overflow-hidden scroll-mt-20">
      <div className="pt-24 pb-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
          <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
          The Platform
        </div>

        <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Engineered for <span className="text-primary">production reality</span>.
        </h2>

        <p className="mt-3 text-sm md:text-base text-slate-500 leading-relaxed max-w-2xl font-sans">
          Practice inside production-grade architectures with realistic constraints and automated senior review.
        </p>
      </div>

      <div className="pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 border border-foreground/10 divide-y md:divide-y-0 md:divide-x divide-foreground/10 bg-surface/5">
          {cards.map((card) => (
            <div
              key={card.fig}
              className="flex flex-col bg-background relative group"
            >
              {card.visual}

              <div className="p-8 space-y-3.5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-primary/70 uppercase block">
                    {card.fig}
                  </span>
                  <h3 className="text-base font-semibold text-foreground tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
