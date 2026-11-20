import { STACKS, type StackMeta } from "@/lib/constants/stacks";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { AlertTriangle, Building2, Code2, ShieldAlert } from "lucide-react";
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

export function AssignmentBrief({
  issue,
  userName,
  selectedStack,
  isPending,
  onAccept,
  onBack,
}: Props) {
  const lockedStacks = STACKS.filter(
    (s) => !s.isActive && s.disciplineKey === selectedStack.disciplineKey,
  );

  return (
    <div
      className="min-h-screen bg-background flex flex-col selection:bg-primary selection:text-background"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(21,104,116,0.07) 1px, transparent 0)",
        backgroundSize: "36px 36px",
      }}
    >
      <OnboardingNav currentStep={3} userName={userName} />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
          <div className="mb-8">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/70 mb-3">
              <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
              Step 03 · Assignment Dossier
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-2">
              Calibration Assignment
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              Review your incoming production ticket and system architecture context before entering the workspace.
            </p>
          </div>

          <div className="space-y-6">
            <SurfaceCard className="p-6 sm:p-8 bg-surface/30 border border-foreground/15">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-foreground/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 border border-foreground/10 bg-background flex items-center justify-center text-primary">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/45 block">
                      Target Company
                    </span>
                    <h2 className="text-lg font-semibold text-foreground">
                      {issue.repo.companyName}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] border border-primary/30 bg-primary/10 text-primary px-2.5 py-1">
                    {selectedStack.label}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 px-2.5 py-1">
                    Level 01 · Starter
                  </span>
                </div>
              </div>

              <div className="py-6 border-b border-foreground/10">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/45 block mb-2">
                  System Context
                </span>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {issue.repo.productContext}
                </p>
              </div>

              <div className="pt-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#c23b3b]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c23b3b] font-semibold">
                      Production Bug Ticket
                    </span>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/40">
                    Assignee: {userName}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3">
                  {issue.title}
                </h3>

                <div className="p-4 bg-background border border-foreground/10 font-mono text-xs text-slate-600 leading-relaxed mb-4">
                  <div className="flex items-center gap-2 text-foreground/40 text-[10px] uppercase tracking-wider mb-2 pb-2 border-b border-foreground/5">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Reported Symptom</span>
                  </div>
                  {issue.surfaceBug}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldAlert className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Your objective is to diagnose the root cause, repair the test suite, and open a pull request.</span>
                </div>
              </div>
            </SurfaceCard>

            {lockedStacks.length > 0 && (
              <div className="flex items-center justify-between px-4 py-3 border border-foreground/10 bg-surface/20 text-foreground/40 font-mono text-[9px] uppercase tracking-[0.18em]">
                <span>Other tracks in {selectedStack.disciplineKey}</span>
                <span>{lockedStacks.map((s) => s.label).join(" · ")} (In development)</span>
              </div>
            )}
          </div>
        </div>
      </main>

      <OnboardingActionBar
        back={<OnboardingBackButton onClick={onBack} disabled={isPending} label="Back" />}
        forward={
          <OnboardingPrimaryButton onClick={onAccept} disabled={isPending}>
            {isPending ? "Initializing Workspace\u2026" : "Accept Assignment & Launch Editor"}
          </OnboardingPrimaryButton>
        }
      />
    </div>
  );
}
