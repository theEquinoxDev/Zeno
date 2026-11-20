import Link from "next/link";
import { LevelBadge } from "@/components/profile/LevelBadge";

export type PastAssignmentItem = {
  id: string;
  status: string;
  issue: {
    title: string;
    difficulty: string;
    repo: { companyName: string };
  };
};

export function AssignmentHistoryList({
  assignments,
}: {
  assignments: PastAssignmentItem[];
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
        Assignment History
      </h2>

      {assignments.length === 0 ? (
        <div className="border border-foreground/10 bg-surface p-6 text-center">
          <p className="text-sm text-foreground/40 font-sans">
            No completed assignments yet.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-foreground/10 border border-foreground/10 bg-surface">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-foreground/[0.02] transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium leading-snug">
                  {assignment.issue.title}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
                  {assignment.issue.repo.companyName} · {assignment.status}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <LevelBadge level={assignment.issue.difficulty} />
                <Link
                  href={`/issues/${assignment.id}/editor`}
                  className="border border-foreground/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground/60 hover:text-foreground hover:border-foreground/20 transition-colors"
                >
                  View Code
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
