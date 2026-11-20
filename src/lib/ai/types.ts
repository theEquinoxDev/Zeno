export type ScoreBreakdown = {
  correctness: number;
  approach: number;
  depth: number;
  style: number;
};

export type ParsedEvaluation = {
  correctAspects: string;
  specificIssues: string;
  strongerApproach: string;
  alternativeApproach: string;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  interviewPassLikelihood: number;
  interviewPassReasoning: string;
};

export type EvaluationInput = {
  issue: {
    title: string;
    surfaceBug: string;
    hiddenImplication: string;
    optionalImprovement: string;
    authorName: string;
    authorContext: string;
    breakageStory: string;
    bugImpact: string;
    referenceSolution: string;
    seniorApproach: string;
    regressionRisks: string;
    concepts: string[];
    filesInvolved: string[];
    interviewRelevance: string;
  };
  repo: {
    companyName: string;
    productContext: string;
    teamSize: string;
  };
  submission: {
    diffContent: string;
    filesChanged: string[];
    attemptNumber: number;
  };
};

export type EvaluationResult = {
  parsed: ParsedEvaluation;
  rawResponse: string;
  tokensUsed: number | null;
  modelUsed: string;
  promptVersion: string;
};

export class EvaluationParseError extends Error {
  readonly rawResponse: string;
  readonly missingSection: string | undefined;

  constructor(message: string, rawResponse: string, missingSection?: string) {
    super(message);
    this.name = "EvaluationParseError";
    this.rawResponse = rawResponse;
    this.missingSection = missingSection;
  }
}

export class AIProviderError extends Error {
  readonly provider: string;
  readonly statusCode: number | undefined;

  constructor(message: string, provider: string, statusCode?: number) {
    super(message);
    this.name = "AIProviderError";
    this.provider = provider;
    this.statusCode = statusCode;
  }
}
