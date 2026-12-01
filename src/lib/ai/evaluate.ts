import { generateText } from "ai";
import { DEFAULT_MODEL_ID, getGatewayModel } from "./provider";
import { buildPrompt, PROMPT_VERSION } from "./prompts";
import { parseEvaluationResponse } from "./parse";
import {
  AIProviderError,
  type EvaluationInput,
  type EvaluationResult,
} from "./types";

const TEMPERATURE = parseFloat(process.env.AI_TEMPERATURE ?? "0.3");
const MAX_TOKENS = parseInt(process.env.AI_MAX_TOKENS ?? "1800", 10);

function getStatusCode(err: unknown): number | undefined {
  if (typeof err === "object" && err !== null && "statusCode" in err) {
    const code = (err as { statusCode?: unknown }).statusCode;
    return typeof code === "number" ? code : undefined;
  }
  return undefined;
}

export async function runEvaluation(
  input: EvaluationInput,
): Promise<EvaluationResult> {
  const { system, user } = buildPrompt(input);

  try {
    const { text: rawResponse, usage } = await generateText({
      model: getGatewayModel(),
      system,
      prompt: user,
      maxOutputTokens: MAX_TOKENS,
      temperature: TEMPERATURE,
    });

    const parsed = parseEvaluationResponse(rawResponse);

    return {
      parsed,
      rawResponse,
      tokensUsed: usage.totalTokens ?? null,
      modelUsed: DEFAULT_MODEL_ID,
      promptVersion: PROMPT_VERSION,
    };
  } catch (err) {
    if (err instanceof AIProviderError) {
      throw err;
    }
    const message =
      err instanceof Error ? err.message : "Vercel AI Gateway request failed";
    throw new AIProviderError(message, "vercel-ai-gateway", getStatusCode(err));
  }
}
