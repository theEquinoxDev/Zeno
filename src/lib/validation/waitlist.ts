import { z } from "zod";

export const waitlistEmailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .pipe(z.email("Enter a valid email address."))
  .transform((email) => email.toLowerCase());

export const joinWaitlistSchema = z.object({
  email: waitlistEmailSchema,
  referrer: z.string().trim().min(1).max(80).optional(),
});

export type JoinWaitlistPayload = z.infer<typeof joinWaitlistSchema>;
