import { CornerDownRight, FileQuestion } from "lucide-react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";

export function ProblemSection() {
  return (
    <section className="relative z-20 flex min-h-[60svh] items-center px-[clamp(28px,6vw,56px)] py-32 border-t border-foreground/10">
      <div className="w-full max-w-6xl mx-auto grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 items-center">
        <div className="space-y-8 lg:pr-16 lg:-translate-y-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-emerald-500">
            <span className="h-1.5 w-1.5 bg-emerald-500" />
            Problem
          </div>
          <p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground">
            Most people learn coding in environments built{" "}
            <span className="italic text-primary">around</span> them.
          </p>
          <div className="h-px w-12 bg-slate-800" />
          <p className="text-lg text-slate-500 font-mono tracking-wide leading-relaxed">
            But real systems don&apos;t care. The moment there&apos;s unfamiliar
            structure, hidden context, or too many moving parts... confidence
            disappears very quickly.
          </p>
        </div>

        <SurfaceCard className="font-mono text-[10px] md:text-xs text-slate-500 select-none p-8 overflow-hidden lg:translate-y-6">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <FileQuestion className="w-24 h-24" />
          </div>

          <div className="space-y-1 relative z-10">
            <div className="text-slate-400">monorepo/</div>
            <div className="pl-4 border-l border-slate-800 ml-1.5 space-y-1">
              <div className="flex items-center gap-2">
                <CornerDownRight className="w-3 h-3 text-slate-700" />
                apps/
              </div>
              <div className="pl-6 border-l border-slate-800/50 ml-1.5 space-y-1">
                <div className="text-primary/70">
                  web/ (where is the entry point?)
                </div>
                <div className="text-slate-600">api/</div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <CornerDownRight className="w-3 h-3 text-slate-700" />
                packages/
              </div>
              <div className="pl-6 border-l border-slate-800/50 ml-1.5 space-y-1">
                <div className="text-slate-600">ui/</div>
                <div className="text-slate-600">core-utils/</div>
                <div className="text-secondary/70 border border-secondary/30 bg-secondary/10 px-2 py-0.5 inline-block mt-1">
                  why is core-utils importing from web?!
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <CornerDownRight className="w-3 h-3 text-slate-700" />
                docker-compose.yml
              </div>
              <div className="flex items-center gap-2">
                <CornerDownRight className="w-3 h-3 text-slate-700" />
                Makefile
              </div>
            </div>
          </div>

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
            style={{
              stroke: "var(--color-primary)",
              strokeWidth: 1,
              strokeDasharray: "4 4",
              fill: "none",
            }}
          >
            <path d="M 120 80 Q 200 50 250 120 T 350 180" />
            <circle cx="120" cy="80" r="3" fill="var(--color-primary)" />
            <circle cx="350" cy="180" r="3" fill="var(--color-primary)" />
          </svg>
        </SurfaceCard>
      </div>
    </section>
  );
}
