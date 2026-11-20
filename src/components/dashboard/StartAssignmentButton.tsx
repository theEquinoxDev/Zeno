"use client";

import { useTransition } from "react";
import { ArrowRight, Loader2, Play } from "lucide-react";
import { requestNextAssignmentAction } from "@/app/(app)/(protected)/dashboard/actions";

export function StartAssignmentButton({
  label = "Start Next Assignment",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const [isPending, startTransition] = useTransition();

  const handleStart = () => {
    startTransition(async () => {
      const res = await requestNextAssignmentAction();
      if (res?.error) {
        alert(res.error);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleStart}
      disabled={isPending}
      className={`inline-flex items-center justify-center gap-2 border border-primary bg-primary px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-background font-semibold transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {isPending ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          <span>Assigning...</span>
        </>
      ) : (
        <>
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>{label}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </>
      )}
    </button>
  );
}
