import Link from "next/link";
import { requireOnboarded } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";

export default async function SubmissionsPage() {
  const session = await requireOnboarded();

  const submissions = await prisma.submission.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      status: true,
      attemptNumber: true,
      createdAt: true,
      linesAdded: true,
      linesRemoved: true,
      filesChanged: true,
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
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10">
        <header className="border-b border-foreground/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
            Submissions
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Patch history
          </h1>
        </header>

        <section className="divide-y divide-foreground/10 border border-foreground/10 bg-surface">
          {submissions.length === 0 ? (
            <p className="px-4 py-5 text-sm text-foreground/40">
              No submissions yet.
            </p>
          ) : (
            submissions.map((submission) => (
              <Link
                key={submission.id}
                href={`/submissions/${submission.id}`}
                className="block px-4 py-4 transition-colors hover:bg-foreground/[0.04]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">
                      {submission.assignment.issue.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-foreground/45">
                      {submission.assignment.issue.repo.companyName} / Attempt{" "}
                      {submission.attemptNumber} / {submission.status}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-foreground/40">
                    {submission.filesChanged.length} files, +{submission.linesAdded}{" "}
                    -{submission.linesRemoved}
                  </p>
                </div>
              </Link>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
