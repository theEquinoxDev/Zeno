import { Boxes, FileCode2, Activity, GitPullRequest } from "lucide-react";

interface ProblemStep {
  number: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  icon: typeof Boxes;
}

const PROBLEMS: ProblemStep[] = [
  {
    number: "01",
    titlePrefix: "Distributed",
    titleAccent: "Architecture",
    description: "Layered monorepos with multi-tier packages, background workers, and shared services.",
    icon: Boxes,
  },
  {
    number: "02",
    titlePrefix: "Undocumented",
    titleAccent: "Context",
    description: "Implicit design choices and legacy constraints written without documentation.",
    icon: FileCode2,
  },
  {
    number: "03",
    titlePrefix: "Regression",
    titleAccent: "Risk",
    description: "Modifying shared modules where small changes ripple across downstream services.",
    icon: Activity,
  },
  {
    number: "04",
    titlePrefix: "Review",
    titleAccent: "Scrutiny",
    description: "Opening pull requests that must satisfy edge cases, concurrency, and senior standards.",
    icon: GitPullRequest,
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="relative z-20 border-t border-foreground/10 px-[clamp(28px,6vw,56px)] bg-background scroll-mt-20">
      <div className="pt-24 pb-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
          <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
          The Problem
        </div>

        <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Why real codebases feel <span className="text-primary">overwhelming</span>.
        </h2>

        <p className="mt-3 text-sm md:text-base text-slate-500 leading-relaxed max-w-2xl font-sans">
          Tutorials prepare you for greenfield development. Real engineering begins years into an existing architecture with constraints you didn&apos;t define.
        </p>
      </div>

      <div className="pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 relative">
          <div className="hidden md:block absolute top-5 left-0 right-0 h-px bg-foreground/10 pointer-events-none z-0" />

          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.number} className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-background border border-foreground/10 flex items-center justify-center text-primary shadow-xs">
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-primary/70 tracking-widest uppercase">
                    {item.number}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-foreground tracking-tight">
                    {item.titlePrefix}{" "}
                    <span className="text-primary">{item.titleAccent}</span>
                  </h3>

                  <p className="text-sm text-slate-500 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
