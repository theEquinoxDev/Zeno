"use server";

import { redirect } from "next/navigation";
import { requireOnboarded } from "@/lib/auth-utils";
import { assignNextIssue } from "@/lib/issues/assign";

export async function requestNextAssignmentAction() {
  const session = await requireOnboarded();

  const result = await assignNextIssue(session.user.id);

  if (!result.ok) {
    if (result.reason === "already_active") {
      redirect("/dashboard");
    }
    return {
      error:
        result.reason === "no_stack"
          ? "Please select a stack in onboarding before requesting an assignment."
          : "No more practice issues available in your stack at this time.",
    };
  }

  redirect(`/issues/${result.assignmentId}/editor`);
}
