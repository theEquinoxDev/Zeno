import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getFirstIssueForStack } from "@/lib/services/onboarding.service";
import OnboardingScreen from "./OnboardingScreen";

export default async function OnboardingPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/login");
  if (session.user.onboardingCompleted) redirect("/dashboard");

  const firstIssue = await getFirstIssueForStack("REACT_NODE");

  if (!firstIssue) {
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
      firstIssue={firstIssue}
      userName={session.user.name ?? "Developer"}
    />
  );
}
