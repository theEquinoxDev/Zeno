import Link from "next/link";
import type { Metadata } from "next";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Issues",
};

export default async function IssuesPage() {
  const session = await requireOnboarded();

  const assignments = await prisma.assignment.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      status: true,
      issue: {
        select: {
          title: true,
          difficulty: true,
          repo: { select: { companyName: true } },
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10">
        <header className="border-b border-foreground/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Issues
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Your assignments
          </h1>
        </header>

        <section className="divide-y divide-foreground/10 border border-foreground/10 bg-surface">
          {assignments.length === 0 ? (
            <p className="px-4 py-5 text-sm text-slate-500">No assignments yet.</p>
          ) : (
            assignments.map((assignment) => (
              <Link
                key={assignment.id}
                href={`/issues/${assignment.id}/editor`}
                className="block px-4 py-4 transition-colors hover:bg-foreground/[0.04]"
              >
                <p className="text-sm font-medium">{assignment.issue.title}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-foreground/45">
                  {assignment.issue.repo.companyName} / {assignment.issue.difficulty} /{" "}
                  {assignment.status}
                </p>
              </Link>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
