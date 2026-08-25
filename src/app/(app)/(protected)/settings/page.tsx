import { notFound } from "next/navigation";
import { getFullUser, requireOnboarded } from "@/lib/auth-utils";

export default async function SettingsPage() {
  const session = await requireOnboarded();
  const user = await getFullUser(session.user.id);
  if (!user) notFound();

  const rows: [string, string][] = [
    ["Email", user.email ?? "Not provided"],
    [
      "GitHub",
      user.githubUsername ? `@${user.githubUsername}` : "Not connected",
    ],
    ["Selected stack", user.selectedStack ?? "Not selected"],
    [
      "Joined",
      user.createdAt.toLocaleDateString("en", {
        month: "short",
        year: "numeric",
      }),
    ],
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
        <header className="border-b border-foreground/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Settings
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Account
          </h1>
        </header>

        <section className="divide-y divide-foreground/10 border border-foreground/10 bg-surface">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="grid gap-1 px-4 py-4 sm:grid-cols-[180px_1fr]"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
                {label}
              </p>
              <p className="text-sm text-foreground/80">{value}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
