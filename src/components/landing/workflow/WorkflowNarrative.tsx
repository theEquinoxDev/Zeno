import { STEPS } from "./workflowData";

export function WorkflowNarrative() {
  return (
    <div className="w-full max-w-sm shrink-0 space-y-6 lg:-translate-y-4">
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
        <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
        The Loop
      </div>

      <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
        Every session runs the same four steps.{" "}
        <span className="text-primary">The repetition is the point.</span>
      </p>

      <div className="h-px w-12 bg-foreground/10" />

      <p className="text-sm text-slate-500 leading-relaxed">
        Tutorials teach you to build once. Zeno trains the skill of coming
        back into an existing system, understanding it, and improving it,
        over and over, until it becomes instinct.
      </p>

      <ol className="space-y-3 pt-2">
        {STEPS.map((step) => (
          <li key={step.n} className="flex items-start gap-3 text-xs">
            <span className="font-mono text-[10px] tracking-[0.22em] text-primary/50 mt-0.5 shrink-0 w-5">
              {step.n}
            </span>
            <div>
              <span className="font-medium text-foreground">{step.label}</span>
              <span className="text-slate-500"> · {step.sublabel}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
