import { Check, Loader2 } from "lucide-react";
import type { ReviewStep } from "./types";

type Props = {
  step: ReviewStep;
  isDone: boolean;
  isCurrent: boolean;
};

export function PipelineStageNode({ step, isDone, isCurrent }: Props) {
  return (
    <div
      className={`flex items-start gap-3.5 px-4 py-3.5 transition-colors duration-300 ${
        isCurrent
          ? "bg-surface/40"
          : isDone
            ? "opacity-65"
            : "opacity-35"
      }`}
    >
      <div className="pt-0.5 shrink-0">
        {isDone ? (
          <div className="w-5 h-5 border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center">
            <Check className="w-3 h-3 text-emerald-500 stroke-[2.25]" />
          </div>
        ) : isCurrent ? (
          <div className="w-5 h-5 border border-primary/40 bg-primary/10 flex items-center justify-center">
            <Loader2 className="w-3 h-3 text-primary animate-spin" />
          </div>
        ) : (
          <div className="w-5 h-5 border border-foreground/15 flex items-center justify-center">
            <span className="font-mono text-[9px] text-foreground/35">
              {step.id}
            </span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-tight text-foreground">
          {step.label}
        </p>
        <p className="mt-0.5 text-[11.5px] text-foreground/55 font-sans leading-snug">
          {step.detail}
        </p>
      </div>
    </div>
  );
}
