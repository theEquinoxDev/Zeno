import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getSession() {
  return getServerSession(authOptions);
}

export async function requireAuth() {
  const session = await getSession();
  if (!session?.user?.id) redirect("/login");
  return session;
}

export async function requireOnboarded() {
  const session = await requireAuth();
  if (!session.user.onboardingCompleted) redirect("/onboarding");
  return session;
}

export async function getFullUser(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      displayName: true,
      bio: true,
      githubUsername: true,
      githubAvatarUrl: true,
      githubProfileUrl: true,
      selectedStack: true,
      currentLevel: true,
      averageScore: true,
      totalSubmissions: true,
      completedIssues: true,
      onboardingCompleted: true,
      createdAt: true,
    },
  });
}
