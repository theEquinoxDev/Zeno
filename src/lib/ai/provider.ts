import { gateway } from "ai";

export const DEFAULT_MODEL_ID =
  process.env.AI_MODEL ?? "google/gemini-4-hydrogen";

export function getGatewayModel(modelId?: string) {
  return gateway(modelId ?? DEFAULT_MODEL_ID);
}
