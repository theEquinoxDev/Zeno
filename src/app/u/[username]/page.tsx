import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth-utils";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SkillRadar } from "@/components/profile/SkillRadar";
import { TrackSkillsCard } from "@/components/profile/TrackSkillsCard";
import { PublicWorkList } from "@/components/profile/PublicWorkList";
import { Logo } from "@/components/layout/Logo";
import { extractSkillScores } from "@/lib/profile-utils";

type Props = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const user = await prisma.user.findFirst({
    where: {
      OR: [{ githubUsername: username }, { id: username }],
      onboardingCompleted: true,
    },
    select: { displayName: true, name: true, githubUsername: true },
  });

  const name = user?.displayName ?? user?.name ?? user?.githubUsername ?? "Developer";
  return {
    title: `${name} (@${username}) · Engineering Portfolio`,
    description: `View verified codebase patches, code review evaluations, and engineering track record for ${name} on Zeno.`,
  };
}

export default async function PublicProfilePage({ params }: Props) {
  const { username } = await params;
  const currentSession = await getSession();

  const user = await prisma.user.findFirst({
    where: {
      OR: [{ githubUsername: username }, { id: username }],
      onboardingCompleted: true,
    },
    select: {
      id: true,
      displayName: true,
      name: true,
      bio: true,
      githubUsername: true,
      githubProfileUrl: true,
      githubAvatarUrl: true,
      currentLevel: true,
      averageScore: true,
      completedIssues: true,
      totalSubmissions: true,
      selectedStack: true,
      createdAt: true,
    },
  });

  if (!user) notFound();

  const isOwner = currentSession?.user?.id === user.id;

  const [submissions, evaluations] = await Promise.all([
    prisma.submission.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        evaluation: { select: { score: true } },
        assignment: {
          select: {
            issue: {
              select: {
                title: true,
                difficulty: true,
                concepts: true,
                repo: { select: { companyName: true } },
              },
            },
          },
        },
      },
    }),

    prisma.evaluation.findMany({
      where: { submission: { userId: user.id } },
      select: { scoreBreakdown: true },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const skillScores = extractSkillScores(evaluations);
  const conceptsPracticed = Array.from(
    new Set(submissions.flatMap((s) => s.assignment.issue.concepts))
  );

  const publicWorkItems = submissions.map((s) => ({
    id: s.id,
    createdAt: s.createdAt,
    attemptNumber: s.attemptNumber,
    filesChangedCount: s.filesChanged.length,
    score: s.evaluation?.score ?? null,
    issue: s.assignment.issue,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-background">
      <header className="border-b border-foreground/10 bg-surface/40 backdrop-blur-md px-6 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Logo size={24} priority />
          <Link
            href="/login"
            className="font-mono text-[11px] uppercase tracking-wider text-foreground/50 hover:text-foreground transition-colors"
          >
            Practice real codebases →
          </Link>
        </div>
      </header>

      <main className="flex-1 pb-16">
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
          />

          <div className="grid gap-6 md:grid-cols-2">
            <SkillRadar scores={skillScores} title="Demonstrated capabilities" />
            <TrackSkillsCard stack={user.selectedStack} concepts={conceptsPracticed} />
          </div>

          <PublicWorkList submissions={publicWorkItems} isOwner={isOwner} />
        </div>
      </main>

      <footer className="border-t border-foreground/10 bg-surface/20 py-8 text-center text-xs text-foreground/40 font-mono">
        <p>Verified codebase evaluation by Zeno · Real bugs. Real codebases.</p>
      </footer>
    </div>
  );
}
