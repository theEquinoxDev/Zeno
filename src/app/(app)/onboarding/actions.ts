"use server";

import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getFirstIssueForStack } from "@/lib/services/onboarding.service";
import type { StackType } from "@/generated/prisma/enums";
import { ACTIVE_STACKS } from "@/lib/constants/stacks";

export async function acceptAssignment(stackKey: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const stackMeta = ACTIVE_STACKS.find((s) => s.key === stackKey);
  if (!stackMeta) throw new Error(`Stack "${stackKey}" is not active.`);

  const issue = await getFirstIssueForStack(
    stackMeta.stackType as StackType,
    stackMeta.disciplineKey,
  );
  if (!issue) throw new Error(`No BEGINNER issue found for "${stackMeta.label}".`);

  const existing = await prisma.assignment.findUnique({
    where: { userId_issueId: { userId: session.user.id, issueId: issue.id } },
  });

  const assignment =
    existing ??
    (await prisma.assignment.create({
      data: {
        userId: session.user.id,
        issueId: issue.id,
        expiresAt: new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000),
      },
    }));

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      onboardingCompleted: true,
      onboardingCompletedAt: new Date(),
      selectedStack: stackMeta.stackType as StackType,
    },
  });

  redirect(`/issues/${assignment.id}/editor`);
}
