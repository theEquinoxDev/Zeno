import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, FileCode2, Code2 } from "lucide-react";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { EvaluationResult } from "@/components/evaluation/EvaluationResult";
import { RegressionWarning } from "@/components/evaluation/RegressionWarning";
import { PassFailIndicator } from "@/components/evaluation/PassFailIndicator";
import { FeedbackSection } from "@/components/evaluation/FeedbackSection";

type Props = {
  params: Promise<{ submissionId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { submissionId } = await params;
  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    select: { assignment: { select: { issue: { select: { title: true } } } } },
  });
  const title = submission?.assignment.issue.title ?? "Review";
  return { title: `${title} | Senior Review Report` };
}

export default async function SubmissionReviewPage({ params }: Props) {
  const { submissionId } = await params;
  const session = await requireOnboarded();

  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: {
      evaluation: true,
      assignment: {
        select: {
          id: true,
          issue: {
            select: {
              title: true,
              referenceSolution: true,
              repo: { select: { companyName: true } },
            },
          },
        },
      },
    },
  });

  if (!submission || submission.userId !== session.user.id) notFound();

  if (!submission.evaluation) {
    redirect(`/submissions/${submission.id}`);
  }

  const evaluation = submission.evaluation;

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-background">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 sm:px-8 py-10">
        <header className="border-b border-foreground/10 pb-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/50">
                <Link
                  href="/dashboard"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3 h-3" />
                  Dashboard
                </Link>
                <span className="text-foreground/20 select-none">/</span>
                <span className="text-foreground/70">
                  {submission.assignment.issue.repo.companyName}
                </span>
                <span className="text-foreground/20 select-none">/</span>
                <span className="text-primary/80">
                  Attempt {submission.attemptNumber} of 3
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                {submission.assignment.issue.title}
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
              <Link
                href={`/submissions/${submission.id}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-foreground/15 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/80 hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                View Diff
              </Link>

              <Link
                href={`/issues/${submission.assignment.id}/editor`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-background font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Code2 className="w-3.5 h-3.5" />
                Iterate in Editor
              </Link>
            </div>
          </div>
        </header>

        <section className="space-y-6">
          <EvaluationResult evaluation={evaluation} />

          <PassFailIndicator
            likelihood={evaluation.interviewPassLikelihood}
            reasoning={evaluation.interviewPassReasoning}
          />

          <RegressionWarning regressionRisks={evaluation.regressionRisks} />

          <FeedbackSection evaluationId={evaluation.id} />
        </section>
      </div>
    </main>
  );
}
