import type { ScoreBreakdown } from "@/lib/ai/types";

export type { ScoreBreakdown };

export type EvaluationView = {
  id: string;
  submissionId: string;
  createdAt: Date;
  completedAt: Date | null;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  correctAspects: string;
  specificIssues: string;
  strongerApproach: string;
  alternativeApproach: string;
  interviewPassLikelihood: number;
  interviewPassReasoning: string;
  modelUsed: string;
  promptVersion: string;
  isCached: boolean;
};

export type EvaluationSummary = Pick<
  EvaluationView,
  "id" | "score" | "scoreBreakdown" | "interviewPassLikelihood" | "completedAt"
>;

export type LevelUpEvent = {
  didLevelUp: boolean;
  previousLevel: string;
  newLevel: string;
};
