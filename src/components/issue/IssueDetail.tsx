import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { LevelBadge } from "@/components/profile/LevelBadge";
import { CtaButton } from "@/components/ui/CtaButton";
import { IssueBadges } from "./IssueBadges";
import { InterviewRelevance } from "./InterviewRelevance";

type IssueDetailProps = {
  issue: {
    title: string;
    surfaceBug: string;
    breakageStory: string;
    difficulty: string;
    bugType: string;
    concepts: string[];
    filesInvolved: string[];
    companiesAskThis: string[];
    interviewRelevance: string;
    repo: {
      companyName: string;
      productContext: string;
    };
  };
  onStart?: () => void;
  isStarting?: boolean;
};

export function IssueDetail({ issue, onStart, isStarting }: IssueDetailProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          {issue.repo.companyName}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">{issue.title}</h1>
        <p className="mt-2 text-sm leading-6 text-foreground/60 font-sans">
          {issue.repo.productContext}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <LevelBadge level={issue.difficulty} />
          <IssueBadges bugType={issue.bugType} concepts={issue.concepts} />
        </div>
      </div>

      <SurfaceCard className="p-5 space-y-2">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          What happened
        </h2>
        <p className="text-sm leading-6 text-foreground/80 font-sans">{issue.breakageStory}</p>
      </SurfaceCard>

      <SurfaceCard className="p-5 space-y-2">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          The bug report
        </h2>
        <p className="text-sm leading-6 text-foreground/80 font-sans">{issue.surfaceBug}</p>
      </SurfaceCard>

      <SurfaceCard className="p-5 space-y-3">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          Files involved
        </h2>
        <div className="flex flex-wrap gap-2">
          {issue.filesInvolved.map((file) => (
            <code
              key={file}
              className="px-2 py-0.5 bg-foreground/5 border border-foreground/10 font-mono text-xs text-foreground/70"
            >
              {file}
            </code>
          ))}
        </div>
      </SurfaceCard>

      <InterviewRelevance
        relevance={issue.interviewRelevance}
        companies={issue.companiesAskThis}
      />

      {onStart && (
        <CtaButton
          onClick={onStart}
          disabled={isStarting}
          label={isStarting ? "Starting..." : "Start working"}
          variant="primary"
          size="lg"
          showArrow={true}
          className="w-full"
        />
      )}
    </div>
  );
}
