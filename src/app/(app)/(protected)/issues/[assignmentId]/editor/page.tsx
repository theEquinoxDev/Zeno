import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EditorShell } from "./EditorShell";
import { applyPatches } from "@/lib/editor/patch";
import { normalizeFileMap, normalizePatchMap } from "@/lib/editor/file-map";
import { getDailyUsage } from "@/lib/rate-limit";
import type { EditorData } from "@/types/editor";

type Props = { params: Promise<{ assignmentId: string }> };

function getEditorAssignment(identifier: string, userId: string) {
  const include = {
    issue: {
      include: {
        repo: {
          select: {
            companyName: true,
            productContext: true,
            baseFiles: true,
          },
        },
      },
    },
    submissions: { select: { id: true } },
  };

  return prisma.assignment
    .findUnique({
      where: { id: identifier },
      include,
    })
    .then((assignment) => {
      if (assignment) return assignment.userId === userId ? assignment : null;

      return prisma.assignment.findFirst({
        where: {
          userId,
          issue: {
            OR: [{ id: identifier }, { slug: identifier }],
          },
        },
        include,
      });
    });
}

export default async function EditorPage({ params }: Props) {
  const { assignmentId } = await params;

  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const assignment = await getEditorAssignment(assignmentId, session.user.id);

  if (!assignment) notFound();
  if (assignment.status === "EXPIRED") redirect("/dashboard");

  const baseFiles = normalizeFileMap(assignment.issue.repo.baseFiles);
  if (!baseFiles) notFound();

  const savedPatches = normalizePatchMap(assignment.savedState);
  const savedState = savedPatches ? applyPatches(baseFiles, savedPatches) : null;

  const [hintUsages, user] = await Promise.all([
    prisma.hintUsage.findMany({
      where: { userId: session.user.id, issueId: assignment.issueId },
      select: { hintLevel: true },
    }),
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { evaluationsUsedToday: true, evaluationResetAt: true },
    }),
  ]);

  const hintsRevealed = hintUsages.length;
  const evaluationsUsedToday = user
    ? getDailyUsage({
        used: user.evaluationsUsedToday,
        resetAt: user.evaluationResetAt,
      }).usedToday
    : 0;

  const data: EditorData = {
    assignmentId: assignment.id,
    issueId: assignment.issueId,
    userId: session.user.id,
    baseFiles,
    savedState,
    issue: {
      id: assignment.issue.id,
      title: assignment.issue.title,
      surfaceBug: assignment.issue.surfaceBug,
      breakageStory: assignment.issue.breakageStory,
      filesInvolved: assignment.issue.filesInvolved,
      hint1: assignment.issue.hint1,
      hint2: assignment.issue.hint2,
      hint3: assignment.issue.hint3,
      difficulty: assignment.issue.difficulty,
      bugType: assignment.issue.bugType,
      repo: {
        companyName: assignment.issue.repo.companyName,
        productContext: assignment.issue.repo.productContext,
      },
    },
    hintsRevealed,
    attemptCount: assignment.submissions.length,
    evaluationsUsedToday,
  };

  return <EditorShell data={data} />;
}
