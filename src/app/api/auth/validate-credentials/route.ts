import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendOtpEmail } from "@/lib/email";

const credentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .pipe(z.email("Enter a valid email address."))
    .transform((e) => e.toLowerCase()),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(100, "Password cannot exceed 100 characters."),
  mode: z.enum(["signin", "signup"]),
  name: z.string().trim().max(50).optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = credentialsSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { email, password, mode, name } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (mode === "signin") {
      if (!existingUser) {
        return NextResponse.json(
          { error: "No account found with this email. Please create an account." },
          { status: 404 }
        );
      }

      if (!existingUser.passwordHash) {
        return NextResponse.json(
          { error: "This account was registered via GitHub or Google. Please sign in with social login." },
          { status: 400 }
        );
      }

      const isValid = await bcrypt.compare(password, existingUser.passwordHash);
      if (!isValid) {
        return NextResponse.json(
          { error: "Incorrect password. Please verify and try again." },
          { status: 401 }
        );
      }
    } else {
      if (existingUser?.passwordHash) {
        return NextResponse.json(
          { error: "An account with this email already exists. Please sign in." },
          { status: 409 }
        );
      }

      const passwordHash = await bcrypt.hash(password, 12);

      if (existingUser) {
        await prisma.user.update({
          where: { id: existingUser.id },
          data: {
            passwordHash,
            name: existingUser.name || name || email.split("@")[0],
          },
        });
      } else {
        const newUser = await prisma.user.create({
          data: {
            email,
            passwordHash,
            name: name || email.split("@")[0],
            emailVerified: null,
          },
        });

        await prisma.waitlistEntry.updateMany({
          where: { email, userId: null },
          data: { userId: newUser.id },
        }).catch(() => {});
      }
    }

    const identifier = `otp:${email}`;

    const recentToken = await prisma.verificationToken.findFirst({
      where: { identifier },
      orderBy: { expires: "desc" },
    });

    if (recentToken) {
      const msLeft = recentToken.expires.getTime() - Date.now();
      const tenMinutes = 10 * 60 * 1000;
      const elapsedMs = tenMinutes - msLeft;
      if (elapsedMs < 30 * 1000) {
        return NextResponse.json(
          { error: "A verification code was recently sent. Please check your inbox or wait 30 seconds." },
          { status: 429 }
        );
      }
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const expires = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.verificationToken.deleteMany({
      where: { identifier },
    });

    await prisma.verificationToken.create({
      data: {
        identifier,
        token: code,
        expires,
      },
    });

    const sent = await sendOtpEmail(email, code);
    if (!sent) {
      return NextResponse.json(
        { error: "Failed to dispatch verification email. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "A 6-digit verification code has been dispatched to your email.",
    });
  } catch (error) {
    console.error("[validate-credentials] Error:", error);
    return NextResponse.json(
      { error: "Authentication service error. Please try again." },
      { status: 500 }
    );
  }
}
