import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { isEditableAssignmentStatus } from "@/lib/issues/validate";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { assignmentId } = await req.json();
  if (!assignmentId) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    select: { userId: true, status: true },
  });

  if (!assignment || assignment.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (!isEditableAssignmentStatus(assignment.status)) {
    return NextResponse.json({ error: "Assignment is not active" }, { status: 409 });
  }

  await prisma.assignment.update({
    where: { id: assignmentId },
    data: {
      savedState: Prisma.DbNull,
      lastSavedAt: null,
      lastActivityAt: new Date(),
    },
  });

  return NextResponse.json({ ok: true });
}
