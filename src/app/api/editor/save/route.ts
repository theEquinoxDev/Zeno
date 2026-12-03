import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { normalizePatchMap } from "@/lib/editor/file-map";
import { isEditableAssignmentStatus } from "@/lib/issues/validate";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { assignmentId, patches } = body;
  const patchMap = normalizePatchMap(patches);

  if (typeof assignmentId !== "string" || !patchMap) {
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
      savedState: patchMap,
      lastSavedAt: new Date(),
      lastActivityAt: new Date(),
    },
  });

  return NextResponse.json({ ok: true });
}
