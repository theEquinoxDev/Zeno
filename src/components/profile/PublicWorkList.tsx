import Link from "next/link";
import { Lock, Unlock, ExternalLink } from "lucide-react";
import { LevelBadge } from "@/components/profile/LevelBadge";
import { scoreColor, formatShortDate } from "@/lib/ui-utils";

export type PublicWorkItem = {
  id: string;
  createdAt: Date;
  attemptNumber: number;
  filesChangedCount: number;
  score?: number | null;
  issue: {
    title: string;
    difficulty: string;
    repo: { companyName: string };
  };
};

type PublicWorkListProps = {
  submissions: PublicWorkItem[];
  isOwner: boolean;
};

export function PublicWorkList({ submissions, isOwner }: PublicWorkListProps) {
  const now = new Date();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          Completed Work & Solutions
        </h2>
        <span className="font-mono text-[10px] text-foreground/40 uppercase tracking-widest">
          {submissions.length} patches
        </span>
      </div>

      {submissions.length === 0 ? (
        <div className="border border-foreground/10 bg-surface p-6 text-center">
          <p className="text-sm text-foreground/40 font-sans">
            No patches submitted yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {submissions.map((s) => {
            const unlockDate = new Date(s.createdAt.getTime() + 7 * 24 * 60 * 60 * 1000);
            const isUnlocked = isOwner || now >= unlockDate;

            return (
              <div
                key={s.id}
                className="border border-foreground/10 bg-surface p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
                      {s.issue.repo.companyName}
                    </p>
                    <h3 className="text-base font-semibold leading-snug text-foreground">
                      {s.issue.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <LevelBadge level={s.issue.difficulty} />
                    {s.score !== undefined && s.score !== null && (
                      <span
                        className={`text-base font-bold tabular-nums ${scoreColor(
                          s.score
                        )}`}
                      >
                        {s.score.toFixed(1)}/10
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-foreground/10 text-xs">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-foreground/40">
                    <span>Attempt {s.attemptNumber}</span>
                    <span>·</span>
                    <span>{s.filesChangedCount} files</span>
                    <span>·</span>
                    <span>{formatShortDate(s.createdAt.toISOString())}</span>
                  </div>

                  {isUnlocked ? (
                    <Link
                      href={`/submissions/${s.id}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
                    >
                      <Unlock className="w-3 h-3" />
                      <span>View code diff</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/40">
                      <Lock className="w-3 h-3" />
                      <span>Diff unlocks {formatShortDate(unlockDate.toISOString())}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
