import { Check } from "lucide-react";

const STEPS = [
  { number: 1 as const, label: "Discipline" },
  { number: 2 as const, label: "Stack" },
  { number: 3 as const, label: "Assignment" },
];

type Props = {
  currentStep: 1 | 2 | 3;
};

export function StepProgress({ currentStep }: Props) {
  return (
    <div className="flex items-center">
      {STEPS.map((step, i) => {
        const isDone = currentStep > step.number;
        const isCurrent = currentStep === step.number;

        return (
          <div key={step.number} className="flex items-center">
            {i > 0 && (
              <div
                className={`w-6 sm:w-12 h-px transition-colors duration-300 ${
                  isDone ? "bg-primary/50" : "bg-foreground/15"
                }`}
              />
            )}
            <div className="flex items-center gap-2 px-1">
              <div
                className={`w-5 h-5 flex items-center justify-center font-mono text-[10px] font-semibold transition-all duration-300 ${
                  isDone
                    ? "bg-primary text-background border border-primary"
                    : isCurrent
                      ? "border border-primary bg-primary/15 text-primary ring-2 ring-primary/20"
                      : "bg-surface/40 text-foreground/35 border border-foreground/15"
                }`}
              >
                {isDone ? <Check className="w-3 h-3 stroke-[2.5]" /> : `0${step.number}`}
              </div>
              <span
                className={`hidden md:inline-block font-mono text-[9px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isCurrent
                    ? "text-primary font-medium"
                    : isDone
                      ? "text-foreground/70"
                      : "text-foreground/35"
                }`}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
