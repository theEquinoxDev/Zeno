import { STACKS, type StackMeta } from "@/lib/constants/stacks";
import { OnboardingNav } from "./OnboardingNav";
import { OnboardingActionBar } from "./OnboardingActionBar";
import { OnboardingPrimaryButton, OnboardingBackButton } from "./OnboardingButtons";

type FirstIssue = {
  title: string;
  surfaceBug: string;
  repo: { companyName: string; productContext: string };
};

type Props = {
  issue: FirstIssue;
  userName: string;
  selectedStack: StackMeta;
  isPending: boolean;
  onAccept: () => void;
  onBack: () => void;
};

export function AssignmentBrief({ issue, userName, selectedStack, isPending, onAccept, onBack }: Props) {
  const lockedStacks = STACKS.filter(
    (s) => !s.isActive && s.disciplineKey === selectedStack.disciplineKey,
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <OnboardingNav currentStep={3} userName={userName} />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-10 py-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-foreground/35">
                Track
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-primary/70 border border-primary/20 bg-primary/6 px-2 py-0.5">
                {selectedStack.label}
              </span>
              {lockedStacks.length > 0 && (
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-foreground/30">
                  {lockedStacks.map((s) => s.label).join(" · ")} — coming soon
                </span>
              )}
            </div>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-foreground/35 mb-2">
              Company
            </p>
            <h1 className="text-2xl font-semibold text-foreground tracking-tight mb-2">
              {issue.repo.companyName}
            </h1>
            <p className="text-sm text-foreground/50 leading-relaxed mb-10">
              {issue.repo.productContext}
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-foreground/35 mb-3">
              Your First Assignment
            </p>
            <h2 className="text-lg font-medium text-foreground mb-3">
              {issue.title}
            </h2>
            <p className="text-sm text-foreground/50 leading-relaxed">
              {issue.surfaceBug}
            </p>
          </div>
        </div>
      </main>

      <OnboardingActionBar
        back={<OnboardingBackButton onClick={onBack} disabled={isPending} label="Back" />}
        forward={
          <OnboardingPrimaryButton onClick={onAccept} disabled={isPending}>
            {isPending ? "Initializing\u2026" : "Accept this Assignment"}
          </OnboardingPrimaryButton>
        }
      />
    </div>
  );
}
