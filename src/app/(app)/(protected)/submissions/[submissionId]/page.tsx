import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, Sparkles, Check, ArrowRight } from "lucide-react";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { DiffViewer } from "@/components/editor/DiffViewer";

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
  return { title: `${title} | Submitted Diff` };
}

export default async function SubmissionDiffPage({ params }: Props) {
  const { submissionId } = await params;
  const session = await requireOnboarded();

  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: {
      evaluation: { select: { score: true } },
      assignment: {
        select: {
          id: true,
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

  const totalDiff = submission.linesAdded + submission.linesRemoved;
  const greenBlocks =
    totalDiff > 0
      ? Math.min(
          5,
          Math.max(0, Math.round((submission.linesAdded / totalDiff) * 5))
        )
      : 0;
  const redBlocks = totalDiff > 0 ? 5 - greenBlocks : 0;

  const displayScore =
    typeof submission.evaluation?.score === "number"
      ? Math.round(
          submission.evaluation.score <= 10
            ? submission.evaluation.score * 10
            : submission.evaluation.score
        )
      : null;

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-background">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 sm:px-8 py-10">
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

            <Link
              href={`/issues/${submission.assignment.id}/editor`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-background font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <Code2 className="w-3.5 h-3.5" />
              Iterate in Editor
            </Link>
          </div>

          <div className="border border-foreground/10 bg-surface/20 px-4 py-2.5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-3">
              <span className="text-foreground/70">
                {submission.filesChanged.length}{" "}
                {submission.filesChanged.length === 1 ? "file" : "files"} changed
              </span>
              <span className="text-foreground/20 select-none">·</span>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  +{submission.linesAdded}
                </span>
                <span className="text-rose-600 dark:text-rose-400 font-semibold">
                  -{submission.linesRemoved}
                </span>
              </div>
              <div className="flex items-center gap-0.5 ml-1">
                {totalDiff === 0 ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-2 w-2 rounded-[1px] bg-foreground/15"
                    />
                  ))
                ) : (
                  <>
                    {Array.from({ length: greenBlocks }).map((_, i) => (
                      <span
                        key={`g-${i}`}
                        className="h-2 w-2 rounded-[1px] bg-emerald-500"
                      />
                    ))}
                    {Array.from({ length: redBlocks }).map((_, i) => (
                      <span
                        key={`r-${i}`}
                        className="h-2 w-2 rounded-[1px] bg-rose-500"
                      />
                    ))}
                  </>
                )}
              </div>
            </div>

            <span className="text-[10.5px] uppercase tracking-widest text-foreground/45">
              Unified Pull Request Diff
            </span>
          </div>
        </header>

        {submission.evaluation ? (
          <section className="border border-emerald-500/20 bg-emerald-500/[0.03] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400 font-semibold">
                <Check className="w-3.5 h-3.5" />
                Senior Review Complete
              </div>
              <p className="text-xs text-foreground/70">
                {displayScore !== null
                  ? `Assessed with score ${displayScore}/100. Read full findings, edge case analysis, and interview signals.`
                  : "Review is ready. View the full assessment report."}
              </p>
            </div>

            <Link
              href={`/submissions/${submission.id}/review`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-background font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all shrink-0 cursor-pointer"
            >
              <span>View Review Report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        ) : (
          <section className="border border-foreground/10 bg-surface/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-primary/80">
                <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                Senior Review
              </div>
              <h2 className="text-lg font-semibold text-foreground tracking-tight">
                Ready for Senior Review
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Inspect your committed changes below. When ready, request senior review to evaluate correctness, architecture, edge cases, and interview signals.
              </p>
            </div>

            <Link
              href={`/submissions/${submission.id}/evaluating`}
              className="px-6 py-3 bg-primary text-background font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Request AI Review
            </Link>
          </section>
        )}

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-foreground/50 font-semibold">
              Changes Committed
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-foreground/40">
              Git Patch
            </span>
          </div>

          <DiffViewer diffContent={submission.diffContent} />
        </section>
      </div>
    </main>
  );
}
