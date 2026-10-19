import type { WorkflowStep } from "./workflowData";
import { getOrbitCardPercent } from "./workflowData";

interface WorkflowOrbitCardProps {
  step: WorkflowStep;
}

export function WorkflowOrbitCard({ step }: WorkflowOrbitCardProps) {
  const { xPct, yPct } = getOrbitCardPercent(step.angle);
  const { Icon } = step;

  return (
    <div
      className="absolute select-none"
      style={{
        left: `${xPct}%`,
        top: `${yPct}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="bg-background border border-foreground/15 px-3 py-2.5 w-[120px] shadow-sm">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Icon className="w-3 h-3 text-primary/70 shrink-0" strokeWidth={1.5} />
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-primary/40">
            {step.n}
          </span>
        </div>
        <p className="text-[11px] font-semibold text-foreground leading-none mb-1">
          {step.label}
        </p>
        <p className="text-[10px] text-slate-500 leading-snug">
          {step.sublabel}
        </p>
      </div>
    </div>
  );
}
