export type FileMap = Record<string, string>;

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export type TreeNode = {
  name: string;
  path: string;
  isDir: boolean;
  children: TreeNode[];
};

export type EditorData = {
  assignmentId: string;
  issueId: string;
  userId: string;
  baseFiles: FileMap;
  savedState: FileMap | null;
  issue: {
    id: string;
    title: string;
    surfaceBug: string;
    breakageStory: string;
    bugImpact: string;
    filesInvolved: string[];
    interviewRelevance: string;
    companiesAskThis: string[];
    simulatedComments: unknown;
    difficulty: string;
    bugType: string;
    repo: {
      companyName: string;
      productContext: string;
    };
  };
  attemptCount: number;
  evaluationsUsedToday: number;
  latestSubmissionId?: string | null;
};
