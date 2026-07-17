import Anthropic from "@anthropic-ai/sdk";

let instance: Anthropic | null = null;

/** Returns null when ANTHROPIC_API_KEY isn't configured yet. */
export function getAnthropicClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!instance) instance = new Anthropic();
  return instance;
}
