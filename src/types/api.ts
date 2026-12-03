import type { ScoreBreakdown } from "@/lib/ai/types";
import type { UserLevel } from "@/generated/prisma/enums";

export type ApiError = {
  error: string;
};

export type SubmitRequest = {
  assignmentId: string;
  patches?: Record<string, string>;
};

export type SubmitResponse = {
  submissionId: string;
};

export type EvaluateResponse = {
  evaluationId: string;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  leveledUp: boolean;
  newLevel?: UserLevel;
};

export type RateEvaluationRequest = {
  evaluationId: string;
  isPositive: boolean;
  feedback?: string;
};

export type RateEvaluationResponse = {
  ok: true;
};
