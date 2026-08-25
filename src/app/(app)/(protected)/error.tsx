"use client";

import Link from "next/link";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AppError({ error, reset }: Props) {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="border border-foreground/10 bg-background">
          <div className="flex items-center justify-between px-6 py-4 border-b border-foreground/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
              Zeno Platform
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-rose-500/70">
              Error
            </span>
          </div>

          <div className="px-6 py-8 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/35">
                Status
              </p>
              <h2 className="text-xl font-semibold text-foreground tracking-tight">
                Something went wrong
              </h2>
            </div>

            <p className="text-sm text-foreground/55 leading-relaxed">
              An unexpected error occurred. If this keeps happening, reach out
              and we will look into it.
            </p>

            {error.digest && (
              <p className="font-mono text-[9px] text-foreground/25">
                Error ref: {error.digest}
              </p>
            )}
          </div>

          <div className="px-6 pb-6 space-y-2">
            <button
              onClick={reset}
              className="group w-full flex items-center justify-center gap-2 px-6 py-3 border border-foreground/15 bg-transparent hover:bg-foreground/[0.04] transition-colors font-mono text-[10px] uppercase tracking-[0.18em] text-primary"
            >
              Try again
            </button>
            <Link
              href="/dashboard"
              className="w-full flex items-center justify-center px-6 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-foreground/35 hover:text-foreground/60 transition-colors"
            >
              Go to dashboard
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
