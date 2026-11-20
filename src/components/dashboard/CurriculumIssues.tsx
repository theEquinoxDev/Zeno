import { IssueCard } from "@/components/issue/IssueCard";

export type CurriculumIssueItem = {
  id: string;
  title: string;
  difficulty: string;
  bugType: string;
  concepts: string[];
  repo: { companyName: string };
};

export function CurriculumIssues({
  issues,
  title = "Available in your curriculum",
  subtitle,
}: {
  issues: CurriculumIssueItem[];
  title?: string;
  subtitle?: string;
}) {
  if (issues.length === 0) return null;

  return (
    <section className="space-y-3 pt-2">
      <div>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs text-foreground/60 font-sans">{subtitle}</p>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {issues.map((issue) => (
          <IssueCard
            key={issue.id}
            id={issue.id}
            title={issue.title}
            companyName={issue.repo.companyName}
            difficulty={issue.difficulty}
            bugType={issue.bugType}
            concepts={issue.concepts.slice(0, 3)}
          />
        ))}
      </div>
    </section>
  );
}
