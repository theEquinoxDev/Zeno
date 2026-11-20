import { AIProviderError } from "../types";
import type { AIProvider, CompletionOptions, CompletionResult } from "./base";

type GeminiCandidate = {
  content?: {
    parts?: Array<{ text?: string }>;
  };
  finishReason?: string;
};

type GeminiGenerateContentResponse = {
  candidates?: GeminiCandidate[];
  usageMetadata?: {
    totalTokenCount?: number;
  };
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
};

const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = "gemini-3.8-flash";
const FALLBACK_MODEL = "gemini-3.8-flash";
const REQUEST_TIMEOUT_MS = 30000;

function normalizeModelName(rawModel?: string | null): string {
  if (!rawModel) return DEFAULT_MODEL;
  const trimmed = rawModel.trim().toLowerCase();
  if (trimmed.startsWith("gemini-")) return trimmed;
  if (/^\d+(\.\d+)?\s*flash$/i.test(trimmed)) {
    return `gemini-${trimmed.replace(/\s+/g, "-")}`;
  }
  return trimmed;
}

export class GeminiProvider implements AIProvider {
  readonly modelId: string;
  private readonly apiKey: string;

  constructor() {
    const key =
      process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!key) {
      throw new Error(
        "Neither GEMINI_API_KEY nor GOOGLE_GENERATIVE_AI_API_KEY is set.",
      );
    }

    this.apiKey = key;
    this.modelId = normalizeModelName(process.env.AI_MODEL);
  }

  private buildRequestBody(options: CompletionOptions): string {
    return JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: options.user }],
        },
      ],
      systemInstruction: {
        parts: [{ text: options.system }],
      },
      generationConfig: {
        temperature: options.temperature,
        maxOutputTokens: options.maxTokens,
      },
    });
  }

  private async executeGenerate(
    model: string,
    requestBody: string,
  ): Promise<GeminiGenerateContentResponse> {
    const url = `${GEMINI_BASE_URL}/${model}:generateContent?key=${this.apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: requestBody,
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "(no response body)");
      throw new AIProviderError(
        `Gemini API error (${response.status}): ${errorText}`,
        "gemini",
        response.status,
      );
    }

    const data = (await response.json()) as GeminiGenerateContentResponse;
    if (data.error) {
      throw new AIProviderError(
        `Gemini error: ${data.error.message}`,
        "gemini",
        data.error.code,
      );
    }

    return data;
  }

  private extractContent(data: GeminiGenerateContentResponse): CompletionResult {
    const content = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("");

    if (!content) {
      const finishReason = data.candidates?.[0]?.finishReason ?? "unknown";
      throw new AIProviderError(
        `Gemini returned empty content. finishReason=${finishReason}`,
        "gemini",
      );
    }

    return {
      text: content,
      tokensUsed: data.usageMetadata?.totalTokenCount ?? null,
    };
  }

  async complete(options: CompletionOptions): Promise<CompletionResult> {
    const requestBody = this.buildRequestBody(options);

    try {
      const responseData = await this.executeGenerate(this.modelId, requestBody);
      return this.extractContent(responseData);
    } catch (err) {
      if (
        err instanceof AIProviderError &&
        err.statusCode === 429 &&
        this.modelId !== FALLBACK_MODEL
      ) {
        try {
          const fallbackData = await this.executeGenerate(FALLBACK_MODEL, requestBody);
          return this.extractContent(fallbackData);
        } catch {
          throw err;
        }
      }
      throw err;
    }
  }
}
