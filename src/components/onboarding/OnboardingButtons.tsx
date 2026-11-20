import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type PrimaryProps = {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
};

export function OnboardingPrimaryButton({ children, onClick, disabled }: PrimaryProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group inline-flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] px-6 py-3 bg-primary text-background hover:bg-primary/90 active:scale-[0.98] transition-all duration-200 shadow-xs disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none select-none w-full sm:w-auto shrink-0"
    >
      <span>{children}</span>
      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}

type BackProps = {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
};

export function OnboardingBackButton({ onClick, disabled, label = "Back" }: BackProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group inline-flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] px-5 py-3 border border-foreground/20 text-foreground/80 hover:border-foreground/45 hover:text-foreground hover:bg-foreground/[0.03] active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none select-none w-full sm:w-auto shrink-0"
    >
      <ArrowLeft className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
      <span>{label}</span>
    </button>
  );
}
