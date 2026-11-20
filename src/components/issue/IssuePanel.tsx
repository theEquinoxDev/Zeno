"use client";

import { IssueNarrative } from "./IssueNarrative";
import { InterviewRelevance } from "./InterviewRelevance";
import { IssueProgress } from "./IssueProgress";
import { LevelBadge } from "../profile/LevelBadge";
import { BugImpactBanner } from "../simulation/BugImpactBanner";
import { PRReviewThread } from "../simulation/PRReviewThread";
import { TeammateComments } from "../simulation/TeammateComments";
import type { EditorData } from "@/types/editor";

type ReviewComment = {
  author: string;
  role: string;
  text: string;
  file?: string;
  line?: number;
  suggestion?: string;
};

type Props = {
  issue: EditorData["issue"];
  attemptCount: number;
  evaluationsUsedToday: number;
};

function parseComments(raw: unknown): ReviewComment[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (c): c is ReviewComment =>
      typeof c === "object" &&
      c !== null &&
      typeof c.author === "string" &&
      typeof c.role === "string" &&
      typeof c.text === "string",
  );
}

export function IssuePanel({ issue, attemptCount, evaluationsUsedToday }: Props) {
  const allComments = parseComments(issue.simulatedComments);
  const reviewComments = allComments.filter((c) => c.file);
  const teamComments = allComments.filter((c) => !c.file);

  return (
    <div className="h-full bg-black border-l border-[#1a1a1a] flex flex-col overflow-hidden">
      <div className="p-4 border-b border-[#1a1a1a] shrink-0 bg-[#070707]">
        <p className="font-mono text-[9.5px] uppercase tracking-widest text-neutral-400 font-semibold mb-0.5">
          {issue.repo.companyName}
        </p>
        <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed">
          {issue.repo.productContext}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5 [scrollbar-width:thin] [scrollbar-color:#2a2a2a_transparent]">
        <div className="flex items-center gap-2">
          <LevelBadge level={issue.difficulty} />
        </div>

        <h1 className="text-sm font-semibold text-neutral-100 leading-snug">
          {issue.title}
        </h1>

        <BugImpactBanner bugImpact={issue.bugImpact} />

        <Divider />

        <IssueNarrative
          breakageStory={issue.breakageStory}
          surfaceBug={issue.surfaceBug}
        />

        {reviewComments.length > 0 && (
          <>
            <Divider />
            <PRReviewThread comments={reviewComments} />
          </>
        )}

        {teamComments.length > 0 && (
          <>
            <Divider />
            <TeammateComments comments={teamComments} />
          </>
        )}

        <Divider />

        <InterviewRelevance
          relevance={issue.interviewRelevance}
          companies={issue.companiesAskThis}
        />

        <Divider />

        <IssueProgress
          attemptCount={attemptCount}
          evaluationsUsedToday={evaluationsUsedToday}
        />
      </div>
    </div>
  );
}

function Divider() {
  return <div className="border-t border-[#1a1a1a]" />;
}
