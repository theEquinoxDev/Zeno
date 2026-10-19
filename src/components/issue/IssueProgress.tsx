"use client";

type Props = {
  attemptCount: number;
  evaluationsUsedToday: number;
  maxAttempts?: number;
  maxDailyEvaluations?: number;
};

export function IssueProgress({
  attemptCount,
  evaluationsUsedToday,
  maxAttempts = 3,
  maxDailyEvaluations = 5,
}: Props) {
  const attemptsRemaining = Math.max(0, maxAttempts - attemptCount);
  const evalsRemaining = Math.max(0, maxDailyEvaluations - evaluationsUsedToday);

  return (
    <div className="space-y-3">
      <Stat
        label="Attempts"
        value={attemptCount}
        max={maxAttempts}
        remaining={attemptsRemaining}
        warnAt={1}
      />
      <Stat
        label="Daily evaluations"
        value={evaluationsUsedToday}
        max={maxDailyEvaluations}
        remaining={evalsRemaining}
        warnAt={1}
      />
    </div>
  );
}

type StatProps = {
  label: string;
  value: number;
  max: number;
  remaining: number;
  warnAt: number;
};

function Stat({ label, value, max, remaining, warnAt }: StatProps) {
  const isWarning = remaining <= warnAt && remaining > 0;
  const isDepleted = remaining === 0;

  const dotColor = isDepleted
    ? "bg-red-500/70"
    : isWarning
      ? "bg-amber-400/70"
      : "bg-neutral-700";

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
          {label}
        </span>
        <span
          className={`font-mono text-[10px] ${
            isDepleted
              ? "text-red-400"
              : isWarning
                ? "text-amber-400"
                : "text-neutral-500"
          }`}
        >
          {value}/{max}
        </span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: max }).map((_, i) => (
          <div
            key={i}
            className={`h-0.5 flex-1 rounded-full transition-colors ${
              i < value ? dotColor : "bg-neutral-800"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
