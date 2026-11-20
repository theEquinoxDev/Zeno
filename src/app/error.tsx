"use client";

import { useEffect } from "react";
import { CtaButton } from "@/components/ui/CtaButton";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="inline-flex items-center gap-2 border border-secondary/20 bg-secondary/10 px-3 py-1 text-secondary font-mono text-[10px] uppercase tracking-widest">
          <span>Error</span>
          {error.digest && <span>· #{error.digest.slice(0, 8)}</span>}
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
          Something unexpected happened.
        </h1>

        <p className="text-sm text-slate-500 leading-relaxed">
          The requested operation encountered an issue. You can retry the request or return to the home overview.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="border border-foreground/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            Try again
          </button>
          <CtaButton
            href="/"
            label="Back to home"
            variant="outline"
            size="sm"
            showArrow={false}
          />
        </div>
      </div>
    </div>
  );
}
