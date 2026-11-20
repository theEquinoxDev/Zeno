import { prisma } from "@/lib/prisma";
import type { StackType } from "@/generated/prisma/enums";
import { FRONTEND_REPO_NAMES } from "@/lib/constants/stacks";

export async function getFirstIssueForStack(
  stackType: StackType,
  disciplineKey?: string,
) {
  const repoNameCondition =
    disciplineKey === "frontend"
      ? { in: FRONTEND_REPO_NAMES }
      : disciplineKey === "backend" && stackType === "REACT_NODE"
        ? { notIn: FRONTEND_REPO_NAMES }
        : undefined;

  return prisma.issue.findFirst({
    where: {
      difficulty: "BEGINNER",
      status: "AVAILABLE",
      repo: {
        stack: stackType,
        isActive: true,
        ...(repoNameCondition ? { name: repoNameCondition } : {}),
      },
    },
    include: {
      repo: {
        select: {
          id: true,
          name: true,
          companyName: true,
          productContext: true,
          stack: true,
        },
      },
    },
    orderBy: [{ orderIndex: "asc" }, { createdAt: "asc" }],
  });
}

export async function getActiveReposForStack(
  stackType: StackType,
  disciplineKey?: string,
) {
  const repoNameCondition =
    disciplineKey === "frontend"
      ? { in: FRONTEND_REPO_NAMES }
      : disciplineKey === "backend" && stackType === "REACT_NODE"
        ? { notIn: FRONTEND_REPO_NAMES }
        : undefined;

  return prisma.repo.findMany({
    where: {
      stack: stackType,
      isActive: true,
      ...(repoNameCondition ? { name: repoNameCondition } : {}),
    },
    select: { id: true, name: true, companyName: true, productContext: true },
    orderBy: { name: "asc" },
  });
}
