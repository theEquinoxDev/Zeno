"use client";

import { useEffect } from "react";

export default function GlobalError({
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
    <html lang="en">
      <body className="min-h-screen bg-[#f5f2ec] text-[#003631] flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full space-y-4 text-center">
          <h1 className="text-xl font-semibold">Application Error</h1>
          <p className="text-sm text-[#45524f]">
            An unexpected error interrupted page execution.
          </p>
          <button
            onClick={() => reset()}
            className="border border-[#003631]/20 px-4 py-2 text-xs font-mono uppercase tracking-wider hover:border-[#156874] transition-colors cursor-pointer"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
