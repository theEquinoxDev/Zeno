"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroSimulationPane } from "./HeroSimulationPane";
import { WaitlistForm, type WaitlistStatus } from "./WaitlistForm";

type HeroSectionProps = {
  initialTotalPeople: number;
};

export function HeroSection({ initialTotalPeople }: HeroSectionProps) {
  const [status, setStatus] = useState<WaitlistStatus>("idle");
  const [totalPeople, setTotalPeople] = useState(initialTotalPeople);

  return (
    <div className="relative w-full min-h-svh lg:h-svh bg-background font-sans selection:bg-primary selection:text-background overflow-x-hidden lg:overflow-hidden">
      <div className="absolute inset-[clamp(12px,3vw,32px)] pointer-events-none z-30 border border-foreground/10">
        <div className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-primary/50" />
        <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-primary/50" />
        <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-primary/50" />
        <div className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-primary/50" />
      </div>

      <div className="absolute top-[clamp(20px,4vw,44px)] right-[clamp(20px,4vw,44px)] z-40 flex items-center gap-5">
        <Link
          href="/login"
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/50 hover:text-primary transition-colors"
        >
          Sign in
        </Link>
        <div className="pointer-events-none text-right font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
          <div className="text-foreground/40">Waitlist</div>
          <div>{totalPeopleLabel(totalPeople)}</div>
        </div>
      </div>

      <main className="relative z-20 grid lg:h-full grid-cols-1 gap-0 px-[clamp(20px,5vw,56px)] pt-[clamp(20px,5vw,48px)] pb-12 lg:pb-[clamp(20px,5vw,48px)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <section className="flex min-h-0 flex-col justify-center pr-0 pb-8 lg:pb-0 lg:pr-14 lg:pt-6">
          <header className="mb-6 flex items-center gap-2.5 md:mb-10 select-none">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-sm">
              <Image
                src="/logo.png"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="h-full w-full object-cover pointer-events-none draggable-none"
                priority
                draggable={false}
              />
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-foreground pointer-events-none">
              Zeno
            </span>
          </header>

          <div className="max-w-2xl">
            <h1 className="mb-6 max-w-[12ch] text-balance text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[3rem] md:text-[4.2rem] lg:text-[5rem]">
              Four years of <br />
              theory. <br />
              <span className="text-primary">
                Zero days
                <br /> of reality.
              </span>
            </h1>

            <div className="mt-2 border-t border-foreground/10 pt-4 md:max-w-xl">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <div className="h-px w-6 bg-primary" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary/80">
                    REAL CODEBASES
                  </p>
                  <p className="text-sm text-slate-500">
                    Code you didn’t write.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="h-px w-6 bg-primary" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary/80">
                    REAL ISSUES
                  </p>
                  <p className="text-sm text-slate-500">
                    Trace the bug. Ship the fix.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="h-px w-6 bg-primary" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary/80">
                    REAL REVIEWS
                  </p>
                  <p className="text-sm text-slate-500">
                    Feedback that feels real.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 max-w-md lg:mt-9">
            <WaitlistForm
              status={status}
              setStatus={setStatus}
              setTotalPeople={setTotalPeople}
            />
          </div>
        </section>

        <section className="flex min-h-0 items-center justify-center lg:justify-end lg:pl-10">
          <div className="w-full max-w-180">
            <HeroSimulationPane />
          </div>
        </section>
      </main>
    </div>
  );
}

function totalPeopleLabel(totalPeople: number) {
  return `${new Intl.NumberFormat("en-US").format(totalPeople)} joined`;
}
