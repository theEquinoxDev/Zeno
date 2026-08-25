import type { ScoreBreakdown } from "@/lib/ai/types";
import type { UserLevel } from "@/generated/prisma/enums";

export type ApiError = {
  error: string;
};

export type ApiOk = {
  ok: true;
};

export type SubmitRequest = {
  assignmentId: string;
};

export type SubmitResponse = {
  submissionId: string;
};

export type EvaluateRequest = {
  submissionId: string;
};

export type EvaluateResponse = {
  evaluationId: string;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  leveledUp: boolean;
  newLevel?: UserLevel;
};

export type SaveEditorRequest = {
  assignmentId: string;
  patches: Record<string, string>;
};

export type SaveEditorResponse = {
  ok: true;
  savedAt: string;
};

export type RevealHintRequest = {
  issueId: string;
  level: "LEVEL_1" | "LEVEL_2" | "LEVEL_3";
};

export type RevealHintResponse = {
  ok: true;
  level: "LEVEL_1" | "LEVEL_2" | "LEVEL_3";
};

export type RateEvaluationRequest = {
  evaluationId: string;
  isPositive: boolean;
  feedback?: string;
};

export type RateEvaluationResponse = {
  ok: true;
};

export type FeedbackNoteRequest = {
  message: string;
  handle?: string;
};

export type FeedbackNoteResponse = {
  ok: true;
};
