import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { otpRequestSchema } from "@/lib/validation/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = otpRequestSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const { email } = result.data;
    const identifier = `otp:${email}`;

    const recentToken = await prisma.verificationToken.findFirst({
      where: { identifier },
      orderBy: { expires: "desc" },
    });

    if (recentToken) {
      const msLeft = recentToken.expires.getTime() - Date.now();
      const tenMinutes = 10 * 60 * 1000;
      const elapsedMs = tenMinutes - msLeft;
      if (elapsedMs < 45 * 1000) {
        return NextResponse.json(
          { error: "Please wait 45 seconds before requesting another code." },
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
        { error: "Failed to dispatch email. Please check the address or try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "A 6-digit code has been sent to your email.",
    });
  } catch (error) {
    console.error("[otp-send] Error generating OTP:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}
