"use client";

import { useState } from "react";
import { WaitlistForm, type WaitlistStatus } from "./WaitlistForm";

export function FinalCtaSection() {
  const [status, setStatus] = useState<WaitlistStatus>("idle");

  return (
    <section className="relative z-20 px-[clamp(28px,6vw,56px)] py-32 lg:py-48 border-t border-slate-900/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="w-full max-w-lg space-y-6 md:-translate-y-4">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 bg-emerald-500" />
            <div className="w-8 h-px bg-primary" />
          </div>
          <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
            If this feeling sounds familiar, you&apos;ll probably understand why
            I&apos;m <span className="text-primary">building this</span>.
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
        <div className="relative overflow-hidden rounded-none bg-slate-100/50 p-6 md:p-8 border border-foreground/[0.04]">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-emerald-500" />
                <span className="text-[10px] uppercase tracking-[0.28em] font-mono text-emerald-500 font-semibold">
                  Core Philosophy
                </span>
              </div>
              <p className="text-base md:text-lg text-foreground font-medium leading-relaxed max-w-2xl">
                Open source remains the{" "}
                <span className="italic text-primary">long‑term teacher</span>.
                Zeno is the <span className="text-emerald-500">on‑ramp</span>{" "}
                for the first hard codebase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
