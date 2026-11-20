import type { EvaluationView } from "@/types/evaluation";

type EvaluationResultProps = {
  evaluation: Pick<
    EvaluationView,
    | "score"
    | "correctAspects"
    | "specificIssues"
    | "strongerApproach"
    | "interviewPassLikelihood"
    | "interviewPassReasoning"
  > & {
    scoreBreakdown?: unknown;
    modelUsed?: string | null;
  };
};

export function EvaluationResult({ evaluation }: EvaluationResultProps) {
  const breakdown = (
    evaluation.scoreBreakdown && typeof evaluation.scoreBreakdown === "object"
      ? evaluation.scoreBreakdown
      : undefined
  ) as Record<string, number> | undefined;

  const displayScore =
    evaluation.score <= 10
      ? Math.round(evaluation.score * 10)
      : Math.round(evaluation.score);

  const isPassing = displayScore >= 70;

  return (
    <div className="space-y-6">
      <div className="border border-foreground/10 bg-surface/30 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-foreground/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/50">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPassing ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              Senior Assessment
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Review Verdict
            </h2>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {typeof evaluation.interviewPassLikelihood === "number" && (
              <div className="space-y-1 sm:text-right">
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/45">
                  Interview Pass
                </span>
                <span className="font-mono text-base sm:text-lg font-semibold text-primary">
                  {evaluation.interviewPassLikelihood}%
                </span>
              </div>
            )}

            <div className="h-8 w-px bg-foreground/10" />

            <div className="space-y-1 sm:text-right">
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/45">
                Overall Score
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
                  {displayScore}
                </span>
                <span className="font-mono text-xs text-foreground/40 font-normal">
                  / 100
                </span>
              </div>
            </div>
          </div>
        </div>

        {breakdown && typeof breakdown.correctness === "number" && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
            {[
              { label: "Correctness", val: breakdown.correctness },
              { label: "Approach", val: breakdown.approach },
              { label: "Depth", val: breakdown.depth },
              { label: "Style", val: breakdown.style },
            ].map(({ label, val }) => {
              const pct =
                typeof val === "number"
                  ? Math.round(val <= 10 ? val * 10 : val)
                  : 0;

              return (
                <div key={label} className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="uppercase tracking-wider text-foreground/50">
                      {label}
                    </span>
                    <span className="font-semibold text-foreground">{pct}%</span>
                  </div>
                  <div className="h-1 w-full bg-foreground/10 overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="border-l-2 border-emerald-500 bg-emerald-500/[0.04] p-5 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400 font-semibold">
            What Worked
          </p>
          <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-sans">
            {evaluation.correctAspects}
          </p>
        </div>

        <div className="border-l-2 border-amber-500 bg-amber-500/[0.04] p-5 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-600 dark:text-amber-400 font-semibold">
            Needs Attention
          </p>
          <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-sans">
            {evaluation.specificIssues}
          </p>
        </div>

        <div className="border-l-2 border-primary bg-primary/[0.04] p-5 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary font-semibold">
            Stronger Approach
          </p>
          <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-sans">
            {evaluation.strongerApproach}
          </p>
        </div>

        {evaluation.interviewPassReasoning && (
          <div className="border-l-2 border-foreground/30 bg-foreground/[0.02] p-5 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/60 font-semibold">
              Interview Context
            </p>
            <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-sans">
              {evaluation.interviewPassReasoning}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
