import type { Metadata } from "next";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { PRHistory, type SubmissionRecord } from "@/components/profile/PRHistory";

export const metadata: Metadata = {
  title: "Submissions",
};

export default async function SubmissionsPage() {
  const session = await requireOnboarded();
  const userId = session.user.id;

  const submissions = await prisma.submission.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      evaluation: { select: { score: true } },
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
  });

  const formattedSubmissions: SubmissionRecord[] = submissions.map((s) => ({
    id: s.id,
    issueTitle: s.assignment.issue.title,
    companyName: s.assignment.issue.repo.companyName,
    score: s.evaluation?.score ?? null,
    attemptNumber: s.attemptNumber,
    filesChanged: s.filesChanged.length,
    createdAt: s.createdAt,
    status: s.status,
  }));

  return (
    <main className="min-h-screen bg-background text-foreground pb-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 sm:px-6 pt-8 sm:pt-12">
        <header className="border-b border-foreground/10 pb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/45">
            Audit log
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
            Patch History
          </h1>
          <p className="mt-2 text-xs text-foreground/60 font-sans">
            All unified diffs submitted for simulated code review and senior evaluation.
          </p>
        </header>

        <PRHistory
          submissions={formattedSubmissions}
          title="Submitted Patches"
          emptyMessage="No patches submitted yet. Your submitted work and AI code reviews will appear here."
        />
      </div>
    </main>
  );
}
