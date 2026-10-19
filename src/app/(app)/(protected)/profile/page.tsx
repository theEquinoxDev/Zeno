import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SkillRadar } from "@/components/profile/SkillRadar";
import { TrackSkillsCard } from "@/components/profile/TrackSkillsCard";
import { PRHistory, type SubmissionRecord } from "@/components/profile/PRHistory";
import { extractSkillScores } from "@/lib/profile-utils";

export const metadata: Metadata = {
  title: "Your Profile",
};

export default async function ProfilePage() {
  const session = await requireOnboarded();
  const userId = session.user.id;

  const [user, submissions, evaluations] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        displayName: true,
        bio: true,
        githubUsername: true,
        githubAvatarUrl: true,
        githubProfileUrl: true,
        currentLevel: true,
        averageScore: true,
        completedIssues: true,
        totalSubmissions: true,
        selectedStack: true,
        createdAt: true,
      },
    }),

    prisma.submission.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        evaluation: { select: { score: true } },
        assignment: {
          select: {
            issue: {
              select: {
                title: true,
                concepts: true,
                repo: { select: { companyName: true } },
              },
            },
          },
        },
      },
    }),

    prisma.evaluation.findMany({
      where: { submission: { userId } },
      select: { scoreBreakdown: true },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  if (!user) notFound();

  const publicHandle = user.githubUsername ?? user.id;
  const publicProfileUrl = `/u/${publicHandle}`;
  const skillScores = extractSkillScores(evaluations);

  const formattedSubmissions: SubmissionRecord[] = submissions.map((s) => ({
    id: s.id,
    issueTitle: s.assignment.issue.title,
    companyName: s.assignment.issue.repo.companyName,
    score: s.evaluation?.score ?? null,
    attemptNumber: s.attemptNumber,
    filesChanged: s.filesChanged.length,
    createdAt: s.createdAt,
    status: s.status,
  }));

  const conceptsPracticed = Array.from(
    new Set(submissions.flatMap((s) => s.assignment.issue.concepts))
  );

  return (
    <main className="min-h-screen bg-background text-foreground pb-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 sm:px-6 pt-8 sm:pt-12">
        <ProfileHeader
          displayName={user.displayName ?? user.name}
          githubUsername={user.githubUsername}
          githubAvatarUrl={user.githubAvatarUrl}
          githubProfileUrl={user.githubProfileUrl}
          bio={user.bio}
          currentLevel={user.currentLevel}
          averageScore={user.averageScore}
          completedIssues={user.completedIssues}
          totalSubmissions={user.totalSubmissions}
          createdAt={user.createdAt}
          publicProfileUrl={publicProfileUrl}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <SkillRadar scores={skillScores} title="Evaluation skill radar" />
          <TrackSkillsCard stack={user.selectedStack} concepts={conceptsPracticed} />
        </div>

        <PRHistory
          submissions={formattedSubmissions}
          title="All Submissions"
          emptyMessage="No submissions recorded yet. Jump into an issue to start building your work history."
        />
      </div>
    </main>
  );
}
