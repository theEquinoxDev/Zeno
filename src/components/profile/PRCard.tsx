import Link from "next/link";
import { scoreColor, formatShortDate } from "@/lib/ui-utils";

type PRCardProps = {
  submissionId: string;
  issueTitle: string;
  companyName: string;
  score: number | null;
  attemptNumber: number;
  filesChanged: number;
  createdAt: string | Date;
  status: string;
};

export function PRCard({
  submissionId,
  issueTitle,
  companyName,
  score,
  attemptNumber,
  filesChanged,
  createdAt,
  status,
}: PRCardProps) {
  const dateStr = typeof createdAt === "string" ? createdAt : createdAt.toISOString();

  return (
    <Link
      href={`/submissions/${submissionId}`}
      className="block border border-foreground/10 bg-surface p-4 transition-all hover:border-foreground/20 hover:bg-foreground/[0.02] group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
            {companyName}
          </p>
          <p className="text-sm font-medium leading-snug truncate group-hover:text-primary transition-colors">
            {issueTitle}
          </p>
        </div>

        {score !== null && (
          <div className="flex items-baseline gap-1 shrink-0">
            <span className={`text-lg font-bold tabular-nums ${scoreColor(score)}`}>
              {score.toFixed(1)}
            </span>
            <span className="font-mono text-[10px] text-foreground/40">/10</span>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-foreground/40">
        <span>Attempt {attemptNumber}</span>
        <span>·</span>
        <span>{filesChanged} {filesChanged === 1 ? "file" : "files"}</span>
        <span>·</span>
        <span>{formatShortDate(dateStr)}</span>
        <span>·</span>
        <span
          className={
            status === "COMPLETED"
              ? "text-emerald-500/80 font-semibold"
              : status === "FAILED"
                ? "text-rose-500/80"
                : "text-foreground/50"
          }
        >
          {status}
        </span>
      </div>
    </Link>
  );
}
