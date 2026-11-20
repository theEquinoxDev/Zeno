import { createProvider } from "./provider";
import { GeminiProvider } from "./providers/gemini";
import { buildPrompt, PROMPT_VERSION } from "./prompts";
import { parseEvaluationResponse } from "./parse";
import type { EvaluationInput, EvaluationResult } from "./types";

const TEMPERATURE = parseFloat(process.env.AI_TEMPERATURE ?? "0.3");
const MAX_TOKENS = parseInt(process.env.AI_MAX_TOKENS ?? "1800", 10);

export async function runEvaluation(input: EvaluationInput): Promise<EvaluationResult> {
  let provider = createProvider();
  const { system, user } = buildPrompt(input);

  try {
    const { text: rawResponse, tokensUsed } = await provider.complete({
      system,
      user,
      maxTokens: MAX_TOKENS,
      temperature: TEMPERATURE,
    });

    const parsed = parseEvaluationResponse(rawResponse);

    return {
      parsed,
      rawResponse,
      tokensUsed,
      modelUsed: provider.modelId,
      promptVersion: PROMPT_VERSION,
    };
  } catch (err) {
    const hasGeminiKey =
      process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;

    if (!(provider instanceof GeminiProvider) && hasGeminiKey) {
      provider = new GeminiProvider();
      const { text: rawResponse, tokensUsed } = await provider.complete({
        system,
        user,
        maxTokens: MAX_TOKENS,
        temperature: TEMPERATURE,
      });

      const parsed = parseEvaluationResponse(rawResponse);

      return {
        parsed,
        rawResponse,
        tokensUsed,
        modelUsed: `${provider.modelId} (fallback)`,
        promptVersion: PROMPT_VERSION,
      };
    }

    throw err;
  }
}
