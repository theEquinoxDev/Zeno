import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { RateEvaluationRequest, RateEvaluationResponse, ApiError } from "@/types/api";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" } satisfies ApiError, { status: 401 });
  }

  const body = (await req.json()) as RateEvaluationRequest;
  const { evaluationId, isPositive, feedback } = body;

  if (!evaluationId || typeof isPositive !== "boolean") {
    return NextResponse.json({ error: "Invalid payload" } satisfies ApiError, { status: 400 });
  }

  const evaluation = await prisma.evaluation.findUnique({
    where: { id: evaluationId },
    select: {
      id: true,
      submission: { select: { userId: true } },
    },
  });

  if (!evaluation || evaluation.submission.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" } satisfies ApiError, { status: 404 });
  }

  await prisma.evaluationRating.upsert({
    where: { evaluationId },
    create: {
      evaluationId,
      userId: session.user.id,
      isPositive,
      feedback: feedback?.trim() || null,
    },
    update: {
      isPositive,
      feedback: feedback?.trim() || null,
    },
  });

  return NextResponse.json({ ok: true } satisfies RateEvaluationResponse);
}
