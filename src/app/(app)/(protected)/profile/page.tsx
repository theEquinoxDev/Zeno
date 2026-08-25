import { notFound } from "next/navigation";
import { getFullUser, requireOnboarded } from "@/lib/auth-utils";

export default async function ProfilePage() {
  const session = await requireOnboarded();
  const user = await getFullUser(session.user.id);
  if (!user) notFound();

  const displayName =
    user.displayName ?? user.name ?? user.githubUsername ?? "Zeno user";

  const stats = [
    { label: "Level", value: user.currentLevel },
    { label: "Avg score", value: Math.round(user.averageScore) },
    { label: "Completed", value: user.completedIssues },
    { label: "Submissions", value: user.totalSubmissions },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
        <header className="border-b border-foreground/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Profile
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            {displayName}
          </h1>
          {user.githubUsername && (
            <p className="mt-1 font-mono text-xs text-foreground/40">
              @{user.githubUsername}
            </p>
          )}
          {user.bio && (
            <p className="mt-3 text-sm leading-6 text-slate-500">{user.bio}</p>
          )}
        </header>

        <section className="grid gap-3 sm:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="border border-foreground/10 bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
                {label}
              </p>
              <p className="mt-2 text-xl font-semibold">{value}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
