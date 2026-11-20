import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="border border-foreground/10 bg-background">
          <div className="flex items-center justify-between px-6 py-4 border-b border-foreground/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
              Zeno Platform
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/70">
              404
            </span>
          </div>

          <div className="px-6 py-8 space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/35">
                Status
              </p>
              <h1 className="text-xl font-semibold text-foreground tracking-tight">
                Page not found
              </h1>
            </div>

            <p className="text-sm text-foreground/55 leading-relaxed">
              This URL does not exist or has been moved. Double-check the
              address or return to home.
            </p>
          </div>

          <div className="px-6 pb-6">
            <Link
              href="/"
              className="group w-full flex items-center justify-center gap-2 px-6 py-3 border border-foreground/15 bg-transparent hover:bg-foreground/[0.04] transition-colors font-mono text-[10px] uppercase tracking-[0.18em] text-primary"
            >
              Return home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
