import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validation/auth";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = registerSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { email, password, name } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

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
          emailVerified: existingUser.emailVerified || new Date(),
        },
      });

      return NextResponse.json({
        success: true,
        message: "Password configured for existing account. You can now sign in.",
      });
    }

    const newUser = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name: name || email.split("@")[0],
        emailVerified: new Date(),
      },
    });

    await prisma.waitlistEntry.updateMany({
      where: { email, userId: null },
      data: { userId: newUser.id },
    }).catch(() => {});

    return NextResponse.json(
      { success: true, message: "Account created successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("[register] Error creating user:", error);
    return NextResponse.json(
      { error: "Failed to create account. Please try again." },
      { status: 500 }
    );
  }
}
