"use client";

import { useTransition } from "react";
import { ACTIVE_STACKS } from "@/lib/constants/stacks";
import { acceptAssignment } from "./actions";
import { AssignmentBrief } from "@/components/onboarding/AssignmentBrief";

type FirstIssue = {
  id: string;
  title: string;
  surfaceBug: string;
  repo: { companyName: string; productContext: string };
};

type Props = {
  firstIssue: FirstIssue;
  userName: string;
};

export default function OnboardingScreen({ firstIssue, userName }: Props) {
  const [isPending, startTransition] = useTransition();

  function handleAccept() {
    const stackKey = ACTIVE_STACKS[0]?.key;
    if (!stackKey) return;
    startTransition(() => acceptAssignment(stackKey));
  }

  return (
    <div className="h-screen overflow-hidden bg-background flex items-center justify-center px-6">
      <AssignmentBrief
        issue={firstIssue}
        userName={userName}
        isPending={isPending}
        onAccept={handleAccept}
      />
    </div>
  );
}
