import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { EvaluationPipeline } from "@/components/pipeline/EvaluationPipeline";

type Props = {
  params: Promise<{ submissionId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { submissionId } = await params;
  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    select: { assignment: { select: { issue: { select: { title: true } } } } },
  });
  const title = submission?.assignment.issue.title ?? "Evaluating";
  return { title: `${title} | Review in Progress` };
}

export default async function SubmissionEvaluatingPage({ params }: Props) {
  const { submissionId } = await params;
  const session = await requireOnboarded();

  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: {
      evaluation: { select: { id: true } },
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

  if (!submission || submission.userId !== session.user.id) notFound();

  if (submission.evaluation) {
    redirect(`/submissions/${submission.id}/review`);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12 bg-background text-foreground selection:bg-primary selection:text-background">
      <EvaluationPipeline
        submissionId={submission.id}
        issueTitle={submission.assignment.issue.title}
        companyName={submission.assignment.issue.repo.companyName}
        filesChanged={submission.filesChanged}
        linesAdded={submission.linesAdded}
        linesRemoved={submission.linesRemoved}
        attemptNumber={submission.attemptNumber}
      />
    </main>
  );
}
