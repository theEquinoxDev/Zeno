import type { Metadata } from "next";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { CurrentAssignmentCard } from "@/components/dashboard/CurrentAssignmentCard";
import { NoActiveAssignmentCard } from "@/components/dashboard/NoActiveAssignmentCard";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { LastReviewCard } from "@/components/dashboard/LastReviewCard";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await requireOnboarded();
  const userId = session.user.id;

  const [user, activeAssignment, lastEvaluationSubmission] =
    await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: {
          name: true,
          displayName: true,
          githubUsername: true,
          currentLevel: true,
          averageScore: true,
          completedIssues: true,
        },
      }),

      prisma.assignment.findFirst({
        where: { userId, status: "IN_PROGRESS" },
        orderBy: { updatedAt: "desc" },
        include: {
          issue: {
            include: {
              repo: { select: { companyName: true } },
            },
          },
          submissions: {
            select: { attemptNumber: true },
            orderBy: { attemptNumber: "desc" },
            take: 1,
          },
        },
      }),

      prisma.submission.findFirst({
        where: { userId, evaluation: { isNot: null } },
        orderBy: { createdAt: "desc" },
        include: {
          evaluation: {
            select: {
              score: true,
              interviewPassReasoning: true,
            },
          },
          assignment: {
            select: {
              issue: {
                select: {
                  title: true,
                  repo: { select: { companyName: true } },
                },
              },
            },
          },
        },
      }),
    ]);

  const firstName =
    user?.displayName?.split(" ")[0] ??
    user?.name?.split(" ")[0] ??
    user?.githubUsername ??
    "Developer";

  const publicProfileUrl = user?.githubUsername
    ? `/u/${user.githubUsername}`
    : `/profile`;

  const currentAttempt = (activeAssignment?.submissions[0]?.attemptNumber ?? 0) + 1;

  return (
    <main className="min-h-screen bg-background text-foreground pb-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 sm:px-6 pt-8 sm:pt-12">
        <DashboardHeader name={firstName} publicProfileUrl={publicProfileUrl} />

        {activeAssignment ? (
          <CurrentAssignmentCard
            assignment={{
              id: activeAssignment.id,
              issue: activeAssignment.issue,
              attemptNumber: currentAttempt,
            }}
          />
        ) : (
          <NoActiveAssignmentCard />
        )}

        <ProgressOverview
          averageScore={user?.averageScore}
          currentLevel={user?.currentLevel ?? "BEGINNER"}
          completedIssues={user?.completedIssues ?? 0}
        />

        {lastEvaluationSubmission?.evaluation && (
          <LastReviewCard
            submission={{
              id: lastEvaluationSubmission.id,
              evaluation: lastEvaluationSubmission.evaluation,
              assignment: lastEvaluationSubmission.assignment,
            }}
          />
        )}
      </div>
    </main>
  );
}
