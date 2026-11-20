import { PRCard } from "./PRCard";

export type SubmissionRecord = {
  id: string;
  issueTitle: string;
  companyName: string;
  score: number | null;
  attemptNumber: number;
  filesChanged: number;
  createdAt: string | Date;
  status: string;
};

type PRHistoryProps = {
  submissions: SubmissionRecord[];
  title?: string;
  emptyMessage?: string;
};

export function PRHistory({
  submissions,
  title = "Submission history",
  emptyMessage = "No submissions recorded yet.",
}: PRHistoryProps) {
  if (submissions.length === 0) {
    return (
      <section className="border border-foreground/10 bg-surface p-6">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45 mb-2">
          {title}
        </h3>
        <p className="text-sm text-foreground/40 font-sans">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          {title}
        </h3>
        <span className="font-mono text-[10px] text-foreground/40 uppercase tracking-widest">
          {submissions.length} total
        </span>
      </div>
      <div className="space-y-2">
        {submissions.map((s) => (
          <PRCard
            key={s.id}
            submissionId={s.id}
            issueTitle={s.issueTitle}
            companyName={s.companyName}
            score={s.score}
            attemptNumber={s.attemptNumber}
            filesChanged={s.filesChanged}
            createdAt={s.createdAt}
            status={s.status}
          />
        ))}
      </div>
    </section>
  );
}
