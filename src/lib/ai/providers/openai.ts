import { AIProviderError } from "../types";
import type { AIProvider, CompletionOptions, CompletionResult } from "./base";

type OpenAIChatResponse = {
  choices: Array<{
    message: { content: string | null };
    finish_reason: string;
  }>;
  usage?: {
    total_tokens: number;
  };
};

export class OpenAIProvider implements AIProvider {
  readonly modelId: string;
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor() {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error("OPENAI_API_KEY is not set.");

    const model = process.env.AI_MODEL;
    if (!model) throw new Error("AI_MODEL is not set.");

    this.apiKey = key;
    this.modelId = model;
    this.baseUrl =
      process.env.AI_BASE_URL?.replace(/\/$/, "") ?? "https://api.openai.com/v1";
  }

  async complete(options: CompletionOptions): Promise<CompletionResult> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.modelId,
        messages: [
          { role: "system", content: options.system },
          { role: "user", content: options.user },
        ],
        temperature: options.temperature,
        max_tokens: options.maxTokens,
      }),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "(no body)");
      throw new AIProviderError(
        `OpenAI ${response.status}: ${body}`,
        "openai",
        response.status,
      );
    }

    const data = (await response.json()) as OpenAIChatResponse;
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new AIProviderError(
        `OpenAI returned empty content. finish_reason=${data.choices[0]?.finish_reason}`,
        "openai",
      );
    }

    return { text: content, tokensUsed: data.usage?.total_tokens ?? null };
  }
}
