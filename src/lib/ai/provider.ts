import { gateway } from "ai";

export const DEFAULT_MODEL_ID =
  process.env.AI_MODEL ?? "deepseek/deepseek-v3.1";

export function getGatewayModel(modelId?: string) {
  return gateway(modelId ?? DEFAULT_MODEL_ID);
}
