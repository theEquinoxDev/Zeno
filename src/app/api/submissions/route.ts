import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  computeUnifiedDiff,
  countDiffLines,
  getChangedFilePaths,
  hasMeaningfulChanges,
} from "@/lib/editor/diff";
import { applyPatches } from "@/lib/editor/patch";
import { normalizeFileMap, normalizePatchMap } from "@/lib/editor/file-map";
import { getDailyUsage } from "@/lib/rate-limit";
import { getPlanLimits } from "@/lib/billing/plan";
import { canSubmit } from "@/lib/issues/validate";
import { expireIfStale } from "@/lib/issues/expire";
import type { SubmitRequest, SubmitResponse, ApiError } from "@/types/api";
import type { AssignmentStatus } from "@/generated/prisma/enums";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" } satisfies ApiError, { status: 401 });
  }

  const body = (await req.json()) as SubmitRequest;
  const { assignmentId } = body;
  if (!assignmentId) {
    return NextResponse.json({ error: "Invalid payload" } satisfies ApiError, { status: 400 });
  }
  const incomingPatches = body.patches ? normalizePatchMap(body.patches) : null;

  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    include: {
      issue: { include: { repo: { select: { baseFiles: true } } } },
      submissions: { select: { id: true } },
    },
  });

  if (!assignment || assignment.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" } satisfies ApiError, { status: 404 });
  }

  const wasExpired = await expireIfStale(assignment.id);
  if (wasExpired) {
    return NextResponse.json({ error: "Assignment has expired." } satisfies ApiError, { status: 409 });
  }

  const { allowed, reason } = canSubmit(
    {
      status: assignment.status as AssignmentStatus,
      expiresAt: assignment.expiresAt,
      submissions: assignment.submissions,
    },
  );
  if (!allowed) {
    return NextResponse.json({ error: reason ?? "Cannot submit." } satisfies ApiError, { status: 409 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      evaluationsUsedToday: true,
      evaluationResetAt: true,
      plan: true,
      planExpiresAt: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" } satisfies ApiError, { status: 404 });
  }

  const now = new Date();
  const limits = getPlanLimits(user.plan, user.planExpiresAt, now);
  const { isNewDay, usedToday } = getDailyUsage({
    used: user.evaluationsUsedToday,
    resetAt: user.evaluationResetAt,
    now,
  });

  if (usedToday >= limits.dailyEvaluations) {
    return NextResponse.json({ error: "Daily evaluation limit reached" } satisfies ApiError, { status: 429 });
  }

  const baseFiles = normalizeFileMap(assignment.issue.repo.baseFiles);
  if (!baseFiles) {
    return NextResponse.json({ error: "Issue files are invalid" }, { status: 500 });
  }

  const savedPatches = incomingPatches ?? normalizePatchMap(assignment.savedState);
  const currentFiles = savedPatches ? applyPatches(baseFiles, savedPatches) : baseFiles;
  const unifiedDiff = computeUnifiedDiff(baseFiles, currentFiles);

  if (!hasMeaningfulChanges(unifiedDiff)) {
    return NextResponse.json(
      { error: "No changes detected. Make sure you addressed the bug." },
      { status: 400 }
    );
  }

  const { added, removed } = countDiffLines(unifiedDiff);
  const filesChanged = getChangedFilePaths(baseFiles, currentFiles);
  const attemptNumber = assignment.submissions.length + 1;
  const solutionUnlocksAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const [submission] = await prisma.$transaction([
    prisma.submission.create({
      data: {
        assignmentId,
        userId: session.user.id,
        diffContent: unifiedDiff,
        filesChanged,
        linesAdded: added,
        linesRemoved: removed,
        status: "PENDING",
        attemptNumber,
      },
    }),
    prisma.assignment.update({
      where: { id: assignmentId },
      data: {
        status: "SUBMITTED",
        submittedAt: now,
        lastActivityAt: now,
        ...(incomingPatches ? { savedState: incomingPatches, lastSavedAt: now } : {}),
        solutionUnlocksAt,
      },
    }),
    prisma.user.update({
      where: { id: session.user.id },
      data: {
        evaluationsUsedToday: isNewDay ? 1 : { increment: 1 },
        evaluationResetAt: isNewDay ? now : undefined,
      },
    }),
  ]);

  return NextResponse.json({ submissionId: submission.id } satisfies SubmitResponse);
}
