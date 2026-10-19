import { OpenAIProvider } from "./providers/openai";
import { AnthropicProvider } from "./providers/anthropic";
import { GeminiProvider } from "./providers/gemini";

export type { AIProvider } from "./providers/base";

export function createProvider() {
  const name = process.env.AI_PROVIDER?.toLowerCase();

  switch (name) {
    case "openai":
      return new OpenAIProvider();
    case "anthropic":
      return new AnthropicProvider();
    case "gemini":
    case "google":
      return new GeminiProvider();
    default: {
      if (process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        return new GeminiProvider();
      }
      if (process.env.ANTHROPIC_API_KEY) {
        return new AnthropicProvider();
      }
      if (process.env.OPENAI_API_KEY) {
        return new OpenAIProvider();
      }
      throw new Error(
        `No valid AI provider configured. Set AI_PROVIDER to "gemini", "anthropic", or "openai".`,
      );
    }
  }
}
