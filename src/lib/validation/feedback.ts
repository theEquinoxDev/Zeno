import { z } from "zod";

export const feedbackNoteSchema = z.object({
  message: z
    .string()
    .trim()
    .min(3, "Write a short note or skip this.")
    .max(800, "Keep it under 800 characters."),
  handle: z.string().trim().max(80).optional(),
});

export type FeedbackNotePayload = z.infer<typeof feedbackNoteSchema>;
