import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LevelBadge } from "@/components/profile/LevelBadge";
import { IssueBadges } from "@/components/issue/IssueBadges";

export type ActiveAssignmentData = {
  id: string;
  issue: {
    title: string;
    surfaceBug: string;
    difficulty: string;
    bugType: string;
    concepts: string[];
    repo: { companyName: string };
  };
  attemptNumber?: number;
};

export function CurrentAssignmentCard({
  assignment,
}: {
  assignment: ActiveAssignmentData;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
          Current Assignment
        </h2>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Active in progress
        </span>
      </div>

      <div className="border border-foreground/15 bg-surface p-6 space-y-5 transition-all hover:border-foreground/25">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/45">
              {assignment.issue.repo.companyName}
            </p>
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
              {assignment.issue.title}
            </h3>
          </div>
          <LevelBadge level={assignment.issue.difficulty} />
        </div>

        <p className="text-sm leading-relaxed text-foreground/70 max-w-2xl font-sans">
          {assignment.issue.surfaceBug}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-foreground/10">
          <div className="flex flex-wrap items-center gap-3">
            <IssueBadges
              bugType={assignment.issue.bugType}
              concepts={assignment.issue.concepts.slice(0, 3)}
            />
            {typeof assignment.attemptNumber === "number" && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-foreground/35">
                Attempt {assignment.attemptNumber}
              </span>
            )}
          </div>

          <Link
            href={`/issues/${assignment.id}/editor`}
            className="inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2 font-mono text-xs uppercase tracking-wider text-background font-semibold hover:bg-primary/90 transition-all shrink-0"
          >
            <span>Continue working</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
