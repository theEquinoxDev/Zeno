import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { DiffViewer } from "@/components/editor/DiffViewer";
import { EvaluationResult } from "@/components/evaluation/EvaluationResult";

type Props = {
  params: Promise<{ submissionId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { submissionId } = await params;
  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    select: { assignment: { select: { issue: { select: { title: true } } } } },
  });
  const title = submission?.assignment.issue.title ?? "Submission";
  return { title };
}

function statusCopy(status: string) {
  switch (status) {
    case "COMPLETED":
      return "Evaluation complete";
    case "FAILED":
      return "Evaluation failed";
    case "EVALUATING":
      return "Evaluation running";
    default:
      return "Evaluation queued";
  }
}

export default async function SubmissionPage({ params }: Props) {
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

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-foreground/10 pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
              {submission.assignment.issue.repo.companyName}
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              {submission.assignment.issue.title}
            </h1>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-foreground/45">
              Attempt {submission.attemptNumber} / {statusCopy(submission.status)}
            </p>
          </div>
          <Link
            href="/dashboard"
            className="border border-foreground/10 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-foreground/60 transition-colors hover:border-foreground/20 hover:text-foreground"
          >
            Dashboard
          </Link>
        </div>

        <section className="grid gap-3 sm:grid-cols-3">
          <div className="border border-foreground/10 bg-surface p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
              Files changed
            </p>
            <p className="mt-2 text-2xl font-semibold">{submission.filesChanged.length}</p>
          </div>
          <div className="border border-foreground/10 bg-surface p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
              Lines added
            </p>
            <p className="mt-2 text-2xl font-semibold text-emerald-500">
              +{submission.linesAdded}
            </p>
          </div>
          <div className="border border-foreground/10 bg-surface p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
              Lines removed
            </p>
            <p className="mt-2 text-2xl font-semibold text-rose-500">
              -{submission.linesRemoved}
            </p>
          </div>
        </section>

        {submission.evaluation ? (
          <EvaluationResult evaluation={submission.evaluation} />
        ) : (
          <section className="border border-foreground/10 bg-surface p-5">
            <h2 className="text-lg font-semibold">{statusCopy(submission.status)}</h2>
            <p className="mt-2 text-sm leading-6 text-foreground/60">
              Your patch was submitted and your diff is saved. Refresh this page
              once evaluation processing completes.
            </p>
          </section>
        )}

        <DiffViewer diffContent={submission.diffContent} />
      </div>
    </main>
  );
}
