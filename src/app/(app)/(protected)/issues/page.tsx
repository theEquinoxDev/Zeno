import type { Metadata } from "next";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { difficultyPool } from "@/lib/issues/assign";
import { CurrentAssignmentCard } from "@/components/dashboard/CurrentAssignmentCard";
import { CurriculumIssues } from "@/components/dashboard/CurriculumIssues";
import { StartAssignmentButton } from "@/components/dashboard/StartAssignmentButton";
import { AssignmentHistoryList } from "@/components/issue/AssignmentHistoryList";
import type { StackType } from "@/generated/prisma/enums";

export const metadata: Metadata = {
  title: "Issues",
};

export default async function IssuesPage() {
  const session = await requireOnboarded();
  const userId = session.user.id;

  const [user, assignments] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { selectedStack: true, currentLevel: true },
    }),

    prisma.assignment.findMany({
      where: { userId },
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
  ]);

  const activeAssignment = assignments.find((a) => a.status === "IN_PROGRESS");
  const pastAssignments = assignments.filter((a) => a.status !== "IN_PROGRESS");

  const seenIssueIds = assignments.map((a) => a.issueId);
  const pool = difficultyPool(user?.currentLevel ?? "BEGINNER");

  const availableIssues = await prisma.issue.findMany({
    where: {
      status: "AVAILABLE",
      repo: {
        isActive: true,
        ...(user?.selectedStack ? { stack: user.selectedStack as StackType } : {}),
      },
      difficulty: { in: pool },
      id: { notIn: seenIssueIds.length > 0 ? seenIssueIds : undefined },
    },
    take: 6,
    orderBy: [{ orderIndex: "asc" }, { createdAt: "asc" }],
    include: {
      repo: { select: { companyName: true } },
    },
  });

  return (
    <main className="min-h-screen bg-background text-foreground pb-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 sm:px-6 pt-8 sm:pt-12">
        <header className="border-b border-foreground/10 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/45">
              Practice track
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
              Assignments & Issues
            </h1>
          </div>
          {!activeAssignment && <StartAssignmentButton label="Assign Next Issue" />}
        </header>

        {activeAssignment && (
          <CurrentAssignmentCard
            assignment={{
              id: activeAssignment.id,
              issue: activeAssignment.issue,
              attemptNumber: (activeAssignment.submissions[0]?.attemptNumber ?? 0) + 1,
            }}
          />
        )}

        <AssignmentHistoryList assignments={pastAssignments} />

        <CurriculumIssues
          issues={availableIssues}
          title="Upcoming in Your Curriculum"
          subtitle={`Curated for your ${user?.selectedStack?.replace(/_/g, " · ") ?? "selected"} track at ${user?.currentLevel ?? "Junior"} level.`}
        />
      </div>
    </main>
  );
}
