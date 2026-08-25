import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await requireOnboarded();

  const [activeAssignment, recentSubmissions] = await Promise.all([
    prisma.assignment.findFirst({
      where: { userId: session.user.id, status: "IN_PROGRESS" },
      orderBy: { updatedAt: "desc" },
      select: { id: true },
    }),
    prisma.submission.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        status: true,
        createdAt: true,
        assignment: {
          select: {
            issue: {
              select: {
                title: true,
                repo: { select: { companyName: true } },
              },
            },
          },
        },
      },
    }),
  ]);

  if (activeAssignment) redirect(`/issues/${activeAssignment.id}/editor`);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10">
        <header className="border-b border-foreground/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Dashboard
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            No active assignment
          </h1>
          <p className="mt-2 text-sm leading-6 text-foreground/60">
            Your current assignment will open here when one is available.
          </p>
        </header>

        <section className="border border-foreground/10 bg-surface">
          <div className="border-b border-foreground/10 px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Recent submissions
          </div>
          <div className="divide-y divide-foreground/10">
            {recentSubmissions.length === 0 ? (
              <p className="px-4 py-5 text-sm text-foreground/40">No submissions yet.</p>
            ) : (
              recentSubmissions.map((submission) => (
                <Link
                  key={submission.id}
                  href={`/submissions/${submission.id}`}
                  className="block px-4 py-4 transition-colors hover:bg-foreground/[0.04]"
                >
                  <p className="text-sm font-medium">
                    {submission.assignment.issue.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-foreground/45">
                    {submission.assignment.issue.repo.companyName} / {submission.status}
                  </p>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
