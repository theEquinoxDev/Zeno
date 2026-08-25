import { prisma } from "@/lib/prisma";
import type { StackType } from "@/generated/prisma/enums";

export async function getFirstIssueForStack(stackType: StackType) {
  return prisma.issue.findFirst({
    where: {
      difficulty: "BEGINNER",
      status: "AVAILABLE",
      repo: { stack: stackType, isActive: true },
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
    orderBy: { orderIndex: "asc" },
  });
}

export async function getActiveReposForStack(stackType: StackType) {
  return prisma.repo.findMany({
    where: { stack: stackType, isActive: true },
    select: { id: true, name: true, companyName: true, productContext: true },
    orderBy: { name: "asc" },
  });
}
