"use client";

import { useState } from "react";
import { WaitlistForm, type WaitlistStatus } from "./WaitlistForm";

export function FinalCtaSection() {
  const [status, setStatus] = useState<WaitlistStatus>("idle");

  return (
    <section className="relative z-20 px-[clamp(28px,6vw,56px)] py-32 lg:py-48 border-t border-foreground/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="w-full max-w-lg space-y-6 md:-translate-y-4">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 bg-emerald-500" />
            <div className="w-8 h-px bg-primary" />
          </div>
          <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
            Most developers know how to build from scratch.{" "}
            <span className="text-primary">
              Almost none are trained to navigate what already exists.
            </span>
          </p>
        </div>

        <div className="w-full max-w-md shrink-0 md:translate-y-6">
          <WaitlistForm
            status={status}
            setStatus={setStatus}
            setTotalPeople={() => {}}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-20 border-t border-foreground/10 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_40px_1fr_40px_1fr] items-stretch gap-0">

          {/* Stage 1 — Before */}
          <div className="py-7 md:pr-10 opacity-35">
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/40 mb-3">Before</p>
            <div className="h-px w-6 bg-foreground/20 mb-5" />
            <p className="text-sm font-medium text-foreground leading-snug mb-2">Tutorial world</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Controlled environments. You build what you define.
            </p>
          </div>

          {/* Connector 1 */}
          <div className="hidden md:flex items-center justify-center">
            <span className="font-mono text-[11px] text-foreground/20">→</span>
          </div>

          {/* Stage 2 — Zeno (center, highlighted) */}
          <div className="relative py-7 md:px-8 border border-primary/25 bg-primary/[0.03]">
            <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-primary/50" />
            <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-primary/50" />
            <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-primary/50" />
            <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-primary/50" />
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-primary/60 mb-3">You are here</p>
            <div className="h-px w-6 bg-primary/40 mb-5" />
            <p className="text-sm font-medium text-foreground leading-snug mb-2">Zeno</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Real codebases. Real bugs. Structured feedback on how you approached it.
            </p>
          </div>

          {/* Connector 2 */}
          <div className="hidden md:flex items-center justify-center">
            <span className="font-mono text-[11px] text-foreground/20">→</span>
          </div>

          {/* Stage 3 — After */}
          <div className="py-7 md:pl-10 opacity-55">
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/40 mb-3">Next</p>
            <div className="h-px w-6 bg-foreground/20 mb-5" />
            <p className="text-sm font-medium text-foreground leading-snug mb-2">Open source</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Real repos. Real teams. Real contribution.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
