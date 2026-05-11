import { generateObject, generateText } from "ai";
import type { z } from "zod";

// Default model via Vercel AI Gateway — auto-routes by string id.
// AI_GATEWAY_API_KEY (or OIDC token on Vercel) is used automatically.
const DEFAULT_MODEL = process.env.WORTHWISE_MODEL ?? "anthropic/claude-sonnet-4-6";

export function hasAIKey() {
  return Boolean(
    process.env.AI_GATEWAY_API_KEY ||
      process.env.ANTHROPIC_API_KEY ||
      process.env.OPENAI_API_KEY ||
      process.env.VERCEL_OIDC_TOKEN,
  );
}

export async function generateStructured<T>(opts: {
  schema: z.ZodSchema<T>;
  prompt: string;
  system?: string;
  model?: string;
}): Promise<T> {
  const { object } = await generateObject({
    model: opts.model ?? DEFAULT_MODEL,
    schema: opts.schema,
    system: opts.system,
    prompt: opts.prompt,
  });
  return object as T;
}

export async function generateReply(opts: {
  system: string;
  prompt: string;
  model?: string;
}): Promise<string> {
  const { text } = await generateText({
    model: opts.model ?? DEFAULT_MODEL,
    system: opts.system,
    prompt: opts.prompt,
  });
  return text;
}
