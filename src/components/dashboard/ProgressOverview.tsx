import { LevelBadge } from "@/components/profile/LevelBadge";
import { getProgressData } from "@/lib/scoring/progress";
import { getLevelInfo } from "@/lib/scoring/level";
import type { UserLevelKey } from "@/lib/scoring/level";

type ProgressOverviewProps = {
  averageScore?: number | null;
  currentLevel: string;
  completedIssues: number;
};

export function ProgressOverview({
  averageScore,
  currentLevel,
  completedIssues,
}: ProgressOverviewProps) {
  const progress = getProgressData(averageScore ?? 0, completedIssues);
  const levelInfo = getLevelInfo(currentLevel as UserLevelKey);

  return (
    <section className="space-y-3">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
        Your Progress
      </h2>
      <div className="grid grid-cols-3 gap-3">
        <div className="border border-foreground/10 bg-surface p-4 text-center sm:text-left">
          <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
            Average score
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            {averageScore && averageScore > 0 ? averageScore.toFixed(1) : "—"}
            {averageScore && averageScore > 0 ? (
              <span className="font-mono text-xs font-normal text-foreground/40">/10</span>
            ) : null}
          </p>
        </div>

        <div className="border border-foreground/10 bg-surface p-4 text-center sm:text-left">
          <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
            Current Level
          </p>
          <div className="mt-2">
            <LevelBadge level={currentLevel} />
          </div>
        </div>

        <div className="border border-foreground/10 bg-surface p-4 text-center sm:text-left">
          <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
            Issues completed
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            {completedIssues}
          </p>
        </div>
      </div>

      <div className="border border-foreground/10 bg-surface p-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
            {levelInfo.label} — {progress.progressPercent}%
          </p>
          {progress.nextLevel && (
            <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/35">
              Next: {progress.nextLevel}
            </p>
          )}
        </div>
        <div className="h-1.5 w-full bg-foreground/10 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress.progressPercent}%` }}
          />
        </div>
        {progress.scoreGapToNextLevel !== null && (
          <p className="text-[11px] text-foreground/40 font-sans">
            {progress.scoreGapToNextLevel} avg score
            {progress.issueGapToNextLevel ? ` and ${progress.issueGapToNextLevel} more issues` : ""}
            {" "}to reach {progress.nextLevel}
          </p>
        )}
      </div>
    </section>
  );
}
