import { Logo } from "@/components/layout/Logo";
import { StepProgress } from "./StepProgress";

type Props = {
  currentStep: 1 | 2 | 3;
  userName: string;
};

export function OnboardingNav({ currentStep, userName }: Props) {
  return (
    <nav className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-foreground/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center">
          <Logo size={26} priority />
        </div>
        <div className="hidden sm:flex items-center justify-center flex-1">
          <StepProgress currentStep={currentStep} />
        </div>
        <div className="flex items-center gap-2 border border-foreground/10 px-3 py-1 bg-surface/30">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70 truncate max-w-[140px]">
            {userName}
          </span>
        </div>
      </div>
      <div className="sm:hidden flex justify-center py-2.5 border-t border-foreground/5 bg-background/50">
        <StepProgress currentStep={currentStep} />
      </div>
    </nav>
  );
}
