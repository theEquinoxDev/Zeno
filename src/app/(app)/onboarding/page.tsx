import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getFirstIssueForStack } from "@/lib/services/onboarding.service";
import { ACTIVE_STACKS } from "@/lib/constants/stacks";
import type { StackType } from "@/generated/prisma/enums";
import OnboardingScreen from "./OnboardingScreen";

export default async function OnboardingPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");
  if (session.user.onboardingCompleted) redirect("/dashboard");

  const entries = await Promise.all(
    ACTIVE_STACKS.map(async (stack) => {
      const issue = await getFirstIssueForStack(
        stack.stackType as StackType,
        stack.disciplineKey,
      );
      return [stack.key, issue] as const;
    }),
  );

  const stackIssues = Object.fromEntries(entries);

  const hasAnyIssue = Object.values(stackIssues).some(Boolean);

  if (!hasAnyIssue) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <p className="font-mono text-sm text-foreground/40">
          No issues seeded. Run the seed script.
        </p>
      </div>
    );
  }

  return (
    <OnboardingScreen
      stackIssues={stackIssues}
      userName={session.user.name ?? "Developer"}
    />
  );
}
