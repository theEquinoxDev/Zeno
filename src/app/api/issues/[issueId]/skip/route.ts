import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { canSkip } from "@/lib/issues/validate";
import type { ApiError } from "@/types/api";

type Params = {
  params: Promise<{ issueId: string }>;
};

export async function POST(_req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" } satisfies ApiError, { status: 401 });
  }

  const { issueId } = await params;

  const assignment = await prisma.assignment.findFirst({
    where: { issueId, userId: session.user.id, status: "IN_PROGRESS" },
    select: { id: true },
  });

  if (!assignment) {
    return NextResponse.json({ error: "No active assignment for this issue." } satisfies ApiError, { status: 404 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { skipsUsedThisWeek: true, skipResetAt: true },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" } satisfies ApiError, { status: 404 });
  }

  const { allowed, remaining } = canSkip(user);
  if (!allowed) {
    return NextResponse.json(
      { error: "No skips remaining this week." } satisfies ApiError,
      { status: 429 },
    );
  }

  const now = new Date();
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;
  const isNewWeek = now.getTime() - user.skipResetAt.getTime() >= msPerWeek;

  await prisma.$transaction([
    prisma.assignment.update({
      where: { id: assignment.id },
      data: { status: "SKIPPED", skippedAt: now },
    }),
    prisma.user.update({
      where: { id: session.user.id },
      data: {
        skipsUsedThisWeek: isNewWeek ? 1 : { increment: 1 },
        skipResetAt: isNewWeek ? now : undefined,
      },
    }),
  ]);

  return NextResponse.json({ ok: true, skipsRemaining: remaining - 1 });
}
