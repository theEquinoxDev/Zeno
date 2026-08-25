export type {
  UserLevel,
  StackType,
  BugType,
  DifficultyLevel,
  AssignmentStatus,
  SubmissionStatus,
  IssueStatus,
  HintRevealLevel,
} from "@/generated/prisma/enums";

export type { UserModel as User } from "@/generated/prisma/models/User";
export type { IssueModel as Issue } from "@/generated/prisma/models/Issue";
export type { AssignmentModel as Assignment } from "@/generated/prisma/models/Assignment";
export type { SubmissionModel as Submission } from "@/generated/prisma/models/Submission";
export type { EvaluationModel as Evaluation } from "@/generated/prisma/models/Evaluation";
export type { RepoModel as Repo } from "@/generated/prisma/models/Repo";
export type { ScoreHistoryModel as ScoreHistory } from "@/generated/prisma/models/ScoreHistory";
