import { z } from "zod";

const authEmailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .pipe(z.email("Enter a valid email address."))
  .transform((email) => email.toLowerCase());

const authPasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(100, "Password cannot exceed 100 characters.");

const authCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Code must be a 6-digit number.");

export const registerSchema = z.object({
  email: authEmailSchema,
  password: authPasswordSchema,
  name: z.string().trim().max(50).optional(),
});

export const otpRequestSchema = z.object({
  email: authEmailSchema,
});

export const otpVerifySchema = z.object({
  email: authEmailSchema,
  code: authCodeSchema,
});

export const forgotPasswordSchema = z.object({
  email: authEmailSchema,
});

export const resetPasswordSchema = z.object({
  email: authEmailSchema,
  code: authCodeSchema,
  newPassword: authPasswordSchema,
});

export type RegisterPayload = z.infer<typeof registerSchema>;
export type OtpRequestPayload = z.infer<typeof otpRequestSchema>;
export type OtpVerifyPayload = z.infer<typeof otpVerifySchema>;
export type ForgotPasswordPayload = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordPayload = z.infer<typeof resetPasswordSchema>;
