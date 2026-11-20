import { AIProviderError } from "../types";
import type { AIProvider, CompletionOptions, CompletionResult } from "./base";

type AnthropicMessageResponse = {
  content: Array<{ type: "text" | "tool_use"; text?: string }>;
  usage: { input_tokens: number; output_tokens: number };
  stop_reason: string;
};

const ANTHROPIC_API_VERSION = "2023-06-01";
const ANTHROPIC_BASE_URL = "https://api.anthropic.com/v1";

export class AnthropicProvider implements AIProvider {
  readonly modelId: string;
  private readonly apiKey: string;

  constructor() {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) throw new Error("ANTHROPIC_API_KEY is not set.");

    const model = process.env.AI_MODEL;
    if (!model) throw new Error("AI_MODEL is not set.");

    this.apiKey = key;
    this.modelId = model;
  }

  async complete(options: CompletionOptions): Promise<CompletionResult> {
    const response = await fetch(`${ANTHROPIC_BASE_URL}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.apiKey,
        "anthropic-version": ANTHROPIC_API_VERSION,
      },
      body: JSON.stringify({
        model: this.modelId,
        max_tokens: options.maxTokens,
        temperature: options.temperature,
        system: options.system,
        messages: [{ role: "user", content: options.user }],
      }),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "(no body)");
      throw new AIProviderError(
        `Anthropic ${response.status}: ${body}`,
        "anthropic",
        response.status,
      );
    }

    const data = (await response.json()) as AnthropicMessageResponse;
    const content = data.content.find((b) => b.type === "text")?.text;

    if (!content) {
      throw new AIProviderError(
        `Anthropic returned empty content. stop_reason=${data.stop_reason}`,
        "anthropic",
      );
    }

    return {
      text: content,
      tokensUsed: data.usage.input_tokens + data.usage.output_tokens,
    };
  }
}
