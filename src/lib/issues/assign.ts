import { prisma } from "@/lib/prisma";
import type { StackType, DifficultyLevel } from "@/generated/prisma/enums";
import { FRONTEND_REPO_NAMES } from "@/lib/constants/stacks";

const ASSIGNMENT_TTL_MS = 48 * 60 * 60 * 1000;

type AssignResult =
  | { ok: true; assignmentId: string; issueId: string }
  | { ok: false; reason: "no_stack" | "no_issues" | "already_active" };

export function difficultyPool(level: string): DifficultyLevel[] {
  const order: DifficultyLevel[] = ["BEGINNER", "JUNIOR", "MID", "SENIOR", "EXPERT"];
  const index = order.indexOf(level as DifficultyLevel);
  if (index === -1) return ["BEGINNER", "JUNIOR"];
  return order.slice(Math.max(0, index - 1), index + 1);
}

export async function assignNextIssue(userId: string): Promise<AssignResult> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { selectedStack: true, currentLevel: true },
  });

  if (!user?.selectedStack) {
    return { ok: false, reason: "no_stack" };
  }

  const active = await prisma.assignment.findFirst({
    where: { userId, status: "IN_PROGRESS" },
    select: { id: true, issueId: true },
  });

  if (active) {
    return { ok: false, reason: "already_active" };
  }

  const previousAssignments = await prisma.assignment.findMany({
    where: { userId },
    select: {
      issueId: true,
      issue: {
        select: {
          repo: {
            select: { name: true },
          },
        },
      },
    },
  });
  const seenIssueIds = previousAssignments.map((a) => a.issueId);
  const isFrontendUser = previousAssignments.some((a) =>
    FRONTEND_REPO_NAMES.includes(a.issue.repo.name),
  );

  const repoNameCondition =
    user.selectedStack === "REACT_NODE"
      ? isFrontendUser
        ? { in: FRONTEND_REPO_NAMES }
        : { notIn: FRONTEND_REPO_NAMES }
      : undefined;

  const pool = difficultyPool(user.currentLevel);

  const candidate = await prisma.issue.findFirst({
    where: {
      status: "AVAILABLE",
      repo: {
        stack: user.selectedStack as StackType,
        isActive: true,
        ...(repoNameCondition ? { name: repoNameCondition } : {}),
      },
      difficulty: { in: pool },
      id: { notIn: seenIssueIds.length > 0 ? seenIssueIds : undefined },
    },
    orderBy: [{ orderIndex: "asc" }, { createdAt: "asc" }],
    select: { id: true },
  });

  if (!candidate) {
    return { ok: false, reason: "no_issues" };
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + ASSIGNMENT_TTL_MS);

  const assignment = await prisma.assignment.create({
    data: {
      userId,
      issueId: candidate.id,
      status: "IN_PROGRESS",
      expiresAt,
      lastActivityAt: now,
    },
  });

  return { ok: true, assignmentId: assignment.id, issueId: candidate.id };
}
