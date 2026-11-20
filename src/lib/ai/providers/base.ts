export type CompletionOptions = {
  system: string;
  user: string;
  maxTokens: number;
  temperature: number;
};

export type CompletionResult = {
  text: string;
  tokensUsed: number | null;
};

export interface AIProvider {
  readonly modelId: string;
  complete(options: CompletionOptions): Promise<CompletionResult>;
}
