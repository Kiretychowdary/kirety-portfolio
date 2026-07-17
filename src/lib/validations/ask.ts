import { z } from "zod";

export const askSchema = z.object({
  question: z.string().trim().min(1, "Ask something first").max(500, "Keep it under 500 characters"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .max(6)
    .optional(),
});

export type AskInput = z.infer<typeof askSchema>;
