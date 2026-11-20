import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { scoreColor } from "@/lib/ui-utils";

export type LastReviewData = {
  id: string;
  evaluation: {
    score: number;
    interviewPassReasoning?: string | null;
  };
  assignment: {
    issue: {
      title: string;
      repo: { companyName: string };
    };
  };
};

export function LastReviewCard({ submission }: { submission: LastReviewData }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
          Last Review
        </h2>
        <span className="font-mono text-[10px] text-foreground/40 uppercase tracking-widest">
          Latest feedback
        </span>
      </div>

      <div className="border border-foreground/10 bg-surface p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
              {submission.assignment.issue.repo.companyName}
            </p>
            <p className="text-base font-semibold leading-snug truncate">
              {submission.assignment.issue.title}
            </p>
          </div>
          <div className="flex items-baseline gap-1 shrink-0">
            <span
              className={`text-xl font-bold tabular-nums ${scoreColor(
                submission.evaluation.score
              )}`}
            >
              {submission.evaluation.score.toFixed(1)}
            </span>
            <span className="font-mono text-xs text-foreground/40">/10</span>
          </div>
        </div>

        {submission.evaluation.interviewPassReasoning && (
          <div className="border-l-2 border-primary/50 pl-3.5 py-0.5">
            <p className="text-xs text-foreground/80 italic font-sans line-clamp-2">
              &ldquo;{submission.evaluation.interviewPassReasoning}&rdquo;
            </p>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <Link
            href={`/submissions/${submission.id}/review`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
          >
            <span>See full review report</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
