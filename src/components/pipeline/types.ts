export type ReviewStep = {
  id: string;
  label: string;
  detail: string;
};

export type PipelineProps = {
  submissionId: string;
  issueTitle: string;
  companyName: string;
  filesChanged: string[];
  linesAdded: number;
  linesRemoved: number;
  attemptNumber: number;
};
