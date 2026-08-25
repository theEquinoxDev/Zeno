import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ username: string }>;
};

export default async function PublicProfilePage({ params }: Props) {
  const { username } = await params;

  const user = await prisma.user.findFirst({
    where: {
      OR: [{ githubUsername: username }, { id: username }],
      onboardingCompleted: true,
    },
    select: {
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
      createdAt: true,
    },
  });

  if (!user) notFound();

  const displayName =
    user.displayName ?? user.name ?? user.githubUsername ?? "Zeno user";

  const stats = [
    { label: "Level", value: user.currentLevel },
    { label: "Avg score", value: Math.round(user.averageScore) },
    { label: "Completed", value: user.completedIssues },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-12">

        {/* Identity */}
        <section className="border-b border-foreground/10 pb-8">
          <div className="flex items-start gap-4">
            {user.githubAvatarUrl ? (
              <Image
                src={user.githubAvatarUrl}
                alt={`${displayName}'s avatar`}
                width={64}
                height={64}
                className="h-16 w-16 rounded-sm border border-foreground/10 object-cover shrink-0"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-foreground/10 bg-surface font-mono text-xl uppercase text-foreground/40">
                {displayName[0]}
              </div>
            )}
            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight">
                {displayName}
              </h1>
              {user.githubUsername && (
                <p className="mt-1 font-mono text-xs text-foreground/40">
                  @{user.githubUsername}
                </p>
              )}
              {user.bio && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                  {user.bio}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid gap-3 sm:grid-cols-3">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="border border-foreground/10 bg-surface p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
                {label}
              </p>
              <p className="mt-2 text-xl font-semibold">{value}</p>
            </div>
          ))}
        </section>

        {/* Activity */}
        <section className="border border-foreground/10 bg-surface p-5">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Activity
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            {displayName} has submitted {user.totalSubmissions} patches since{" "}
            {user.createdAt.toLocaleDateString("en", {
              month: "short",
              year: "numeric",
            })}
            .
          </p>
          {user.githubProfileUrl && (
            <a
              href={user.githubProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex border border-foreground/10 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-foreground/50 transition-colors hover:border-foreground/20 hover:text-foreground"
            >
              GitHub profile
            </a>
          )}
        </section>
      </div>
    </main>
  );
}
