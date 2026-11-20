import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { IssuePreviewClient } from "./IssuePreviewClient";

type Props = {
  params: Promise<{ assignmentId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { assignmentId } = await params;
  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    select: { issue: { select: { title: true } } },
  });
  const title = assignment?.issue.title ?? "Issue Preview";
  return { title: `${title} | Zeno` };
}

export default async function IssuePreviewPage({ params }: Props) {
  const { assignmentId } = await params;
  const session = await requireOnboarded();

  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    select: {
      id: true,
      userId: true,
      status: true,
      issue: {
        select: {
          title: true,
          surfaceBug: true,
          breakageStory: true,
          difficulty: true,
          bugType: true,
          concepts: true,
          filesInvolved: true,
          companiesAskThis: true,
          interviewRelevance: true,
          repo: {
            select: {
              companyName: true,
              productContext: true,
            },
          },
        },
      },
    },
  });

  if (!assignment || assignment.userId !== session.user.id) notFound();
  if (assignment.status === "EXPIRED") redirect("/dashboard");

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-background">
      <div className="mx-auto w-full max-w-2xl px-6 sm:px-8 py-10">
        <IssuePreviewClient
          assignmentId={assignment.id}
          issue={assignment.issue}
        />
      </div>
    </main>
  );
}
