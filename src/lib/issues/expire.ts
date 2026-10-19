import { prisma } from "@/lib/prisma";

export async function expireStaleAssignments(now = new Date()) {
  const result = await prisma.assignment.updateMany({
    where: {
      status: "IN_PROGRESS",
      expiresAt: { lt: now },
    },
    data: { status: "EXPIRED" },
  });

  return { expiredCount: result.count };
}

export async function expireIfStale(assignmentId: string, now = new Date()): Promise<boolean> {
  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    select: { status: true, expiresAt: true },
  });

  if (!assignment || assignment.status !== "IN_PROGRESS") return false;
  if (now <= assignment.expiresAt) return false;

  await prisma.assignment.update({
    where: { id: assignmentId },
    data: { status: "EXPIRED" },
  });

  return true;
}
