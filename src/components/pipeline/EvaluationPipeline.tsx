"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PipelineTrack } from "./PipelineTrack";
import { PatchSummaryCard } from "./PatchSummaryCard";
import { EvaluationError } from "./EvaluationError";
import type { PipelineProps, ReviewStep } from "./types";

const REVIEW_STEPS: ReviewStep[] = [
  {
    id: "01",
    label: "Reading your diff",
    detail: "Looking through the modified files and surrounding code",
  },
  {
    id: "02",
    label: "Checking edge cases",
    detail: "Comparing your fix against the root cause and side effects",
  },
  {
    id: "03",
    label: "Writing PR notes",
    detail: "Putting together review comments and score breakdown",
  },
];

function formatElapsed(seconds: number): string {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function EvaluationPipeline({
  submissionId,
  issueTitle,
  companyName,
  filesChanged,
  linesAdded,
  linesRemoved,
  attemptNumber,
}: PipelineProps) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [attempt]);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStepIndex((prev) =>
        prev < REVIEW_STEPS.length - 1 ? prev + 1 : prev,
      );
    }, 3200);
    return () => clearInterval(stepTimer);
  }, [attempt]);

  useEffect(() => {
    let isMounted = true;
    let pollTimer: ReturnType<typeof setTimeout> | null = null;
    let pollAttempts = 0;

    function scheduleRefreshPoll() {
      if (!isMounted || pollAttempts >= 20) {
        if (isMounted) {
          setError("Review is taking longer than expected. Try refreshing.");
        }
        return;
      }
      pollAttempts += 1;
      pollTimer = setTimeout(() => {
        if (isMounted) {
          router.refresh();
          scheduleRefreshPoll();
        }
      }, 3000);
    }

    async function run() {
      try {
        const res = await fetch("/api/evaluation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ submissionId }),
        });

        if (!isMounted) return;

        if (res.status === 409) {
          scheduleRefreshPoll();
          return;
        }

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setError(data.error || "Something went wrong while reviewing your patch.");
          return;
        }

        setStepIndex(REVIEW_STEPS.length);
        setTimeout(() => {
          if (isMounted) router.replace(`/submissions/${submissionId}/review`);
        }, 500);
      } catch {
        if (isMounted) {
          scheduleRefreshPoll();
        }
      }
    }

    run();

    return () => {
      isMounted = false;
      if (pollTimer) clearTimeout(pollTimer);
    };
  }, [submissionId, router, attempt]);

  function handleRetry() {
    setError(null);
    setStepIndex(0);
    setSeconds(0);
    setAttempt((n) => n + 1);
  }

  if (error) {
    return (
      <EvaluationError
        submissionId={submissionId}
        message={error}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="w-full max-w-lg space-y-6">
      <header className="space-y-2 border-b border-foreground/10 pb-5">
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/50">
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate text-foreground/70">{companyName}</span>
            <span className="text-foreground/20 select-none">/</span>
            <span className="text-primary/80 shrink-0">
              Attempt {attemptNumber} of 3
            </span>
          </div>
          <span className="tabular-nums text-foreground/60 shrink-0">
            {formatElapsed(seconds)}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground leading-snug">
          {issueTitle}
        </h1>

        <p className="text-xs text-foreground/55 font-sans">
          Reviewing your pull request. You&apos;ll be redirected as soon as the notes are ready.
        </p>
      </header>

      <PatchSummaryCard
        filesChanged={filesChanged}
        linesAdded={linesAdded}
        linesRemoved={linesRemoved}
      />

      <PipelineTrack steps={REVIEW_STEPS} currentStepIndex={stepIndex} />

      <div className="flex items-center justify-between pt-1">
        <Link
          href={`/submissions/${submissionId}`}
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-foreground/45 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3 h-3" />
          View submitted diff
        </Link>

        <span className="font-mono text-[10.5px] text-foreground/40">
          Usually takes 5–15s
        </span>
      </div>
    </div>
  );
}
