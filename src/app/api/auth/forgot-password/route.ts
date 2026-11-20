import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { forgotPasswordSchema } from "@/lib/validation/auth";
import { sendPasswordResetEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = forgotPasswordSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const { email } = result.data;
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({
        success: true,
        message: "If an account matches this email, a reset code has been dispatched.",
      });
    }

    const identifier = `reset:${email}`;

    const recentToken = await prisma.verificationToken.findFirst({
      where: { identifier },
      orderBy: { expires: "desc" },
    });

    if (recentToken) {
      const msLeft = recentToken.expires.getTime() - Date.now();
      const oneHour = 60 * 60 * 1000;
      const elapsedMs = oneHour - msLeft;
      if (elapsedMs < 60 * 1000) {
        return NextResponse.json(
          { error: "Please wait 60 seconds before requesting another reset code." },
          { status: 429 }
        );
      }
    }

    const code = crypto.randomInt(100000, 1000000).toString();
    const expires = new Date(Date.now() + 60 * 60 * 1000);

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

    const baseUrl = process.env.NEXTAUTH_URL || "https://tryzeno.tech";
    const resetUrl = `${baseUrl}/login?view=reset&email=${encodeURIComponent(email)}&code=${code}`;

    const sent = await sendPasswordResetEmail(email, resetUrl, code);
    if (!sent) {
      return NextResponse.json(
        { error: "Failed to send reset email. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Password reset code sent. Check your inbox.",
    });
  } catch (error) {
    console.error("[forgot-password] Error processing request:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}
