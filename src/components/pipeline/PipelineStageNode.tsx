import { Check, Loader2 } from "lucide-react";
import type { PipelineStage } from "./types";

type Props = {
  stage: PipelineStage;
  isDone: boolean;
  isCurrent: boolean;
};

export function PipelineStageNode({ stage, isDone, isCurrent }: Props) {
  return (
    <div
      className={`flex items-start gap-3 py-3 px-4 transition-all duration-500 ${
        isCurrent
          ? "bg-primary/[0.06]"
          : isDone
            ? "opacity-60"
            : "opacity-30"
      }`}
    >
      <div className="pt-0.5 shrink-0">
        {isDone ? (
          <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center">
            <Check className="w-3 h-3 text-emerald-600 stroke-[2.5]" />
          </div>
        ) : isCurrent ? (
          <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center">
            <Loader2 className="w-3 h-3 text-primary animate-spin" />
          </div>
        ) : (
          <div className="w-5 h-5 rounded-full border border-foreground/15 flex items-center justify-center">
            <span className="font-mono text-[9px] text-foreground/30">{stage.n}</span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`font-mono text-[12px] font-medium tracking-tight leading-tight transition-colors ${
            isCurrent
              ? "text-foreground"
              : isDone
                ? "text-foreground/70"
                : "text-foreground/40"
          }`}
        >
          {stage.label}
        </p>
        <p
          className={`mt-0.5 text-[11px] font-sans transition-colors ${
            isCurrent ? "text-foreground/55" : "text-foreground/35"
          }`}
        >
          {isCurrent ? stage.statusText : stage.sublabel}
        </p>
      </div>

      {isDone && (
        <span className="font-mono text-[10px] text-emerald-600/70 pt-0.5 shrink-0">done</span>
      )}
      {isCurrent && (
        <span className="font-mono text-[10px] text-primary/70 pt-0.5 shrink-0 animate-pulse">
          running
        </span>
      )}
    </div>
  );
}
