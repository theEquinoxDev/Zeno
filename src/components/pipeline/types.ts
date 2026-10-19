export type PipelineStage = {
  n: string;
  label: string;
  sublabel: string;
  statusText: string;
};

export type PipelineProps = {
  submissionId: string;
  issueTitle: string;
  companyName: string;
  filesChangedCount: number;
};
