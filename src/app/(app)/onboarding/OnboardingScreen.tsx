"use client";

import { useState, useTransition } from "react";
import { acceptAssignment } from "./actions";
import { DisciplineSelector } from "@/components/onboarding/DisciplineSelector";
import { StackSelector } from "@/components/onboarding/StackSelector";
import { AssignmentBrief } from "@/components/onboarding/AssignmentBrief";
import { getStackByKey, type StackMeta } from "@/lib/constants/stacks";

type Step = "select-discipline" | "select-stack" | "assignment-brief";

type FirstIssue = {
  id: string;
  title: string;
  surfaceBug: string;
  repo: { companyName: string; productContext: string };
};

type Props = {
  stackIssues: Record<string, FirstIssue | null>;
  userName: string;
};

export default function OnboardingScreen({ stackIssues, userName }: Props) {
  const [step, setStep] = useState<Step>("select-discipline");
  const [disciplineKey, setDisciplineKey] = useState<string | null>(null);
  const [selectedStack, setSelectedStack] = useState<StackMeta | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDisciplineConfirm(key: string) {
    setDisciplineKey(key);
    setStep("select-stack");
  }

  function handleStackConfirm(stackKey: string) {
    const stack = getStackByKey(stackKey);
    if (!stack) return;
    setSelectedStack(stack);
    setStep("assignment-brief");
  }

  function handleBackToDisciline() {
    setSelectedStack(null);
    setStep("select-discipline");
  }

  function handleBackToStack() {
    setStep("select-stack");
  }

  function handleAccept() {
    if (!selectedStack) return;
    startTransition(() => acceptAssignment(selectedStack.key));
  }

  return (
    <div className="bg-background">
      {step === "select-discipline" && (
        <DisciplineSelector
          userName={userName}
          onConfirm={handleDisciplineConfirm}
        />
      )}

      {step === "select-stack" && disciplineKey && (
        <StackSelector
          userName={userName}
          disciplineKey={disciplineKey}
          onConfirm={handleStackConfirm}
          onBack={handleBackToDisciline}
        />
      )}

      {step === "assignment-brief" && selectedStack && (() => {
        const issue = stackIssues[selectedStack.key];
        if (!issue) {
          return (
            <div className="min-h-screen bg-background flex items-center justify-center font-mono text-sm text-foreground/40">
              No issues seeded for this stack. Run the seed script.
            </div>
          );
        }
        return (
          <AssignmentBrief
            issue={issue}
            userName={userName}
            selectedStack={selectedStack}
            isPending={isPending}
            onAccept={handleAccept}
            onBack={handleBackToStack}
          />
        );
      })()}
    </div>
  );
}
