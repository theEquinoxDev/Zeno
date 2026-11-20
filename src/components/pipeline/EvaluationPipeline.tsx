"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { PipelineTrack } from "./PipelineTrack";
import { PipelineStatusTicker } from "./PipelineStatusTicker";
import { useEvaluation } from "@/hooks/useEvaluation";
import type { PipelineProps, PipelineStage } from "./types";

const STAGES: PipelineStage[] = [
  {
    n: "01",
    label: "Patch Structure",
    sublabel: "Parsing diff & ASTs",
    statusText: "Analyzing unified diff and mapping modified lines…",
  },
  {
    n: "02",
    label: "Edge Verification",
    sublabel: "Checking constraints",
    statusText: "Testing boundary conditions against repository specs…",
  },
  {
    n: "03",
    label: "Architecture Audit",
    sublabel: "Evaluating patterns",
    statusText: "Inspecting code conventions and regression surface…",
  },
  {
    n: "04",
    label: "Staff Review",
    sublabel: "Synthesizing verdict",
    statusText: "Compiling senior review critique and interview score…",
  },
];

export function EvaluationPipeline({
  submissionId,
  issueTitle,
  companyName,
  filesChangedCount,
}: PipelineProps) {
  const router = useRouter();
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [triggerError, setTriggerError] = useState<string | null>(null);
  const [pollId, setPollId] = useState<string | null>(null);
  const hasTriggered = useRef(false);

  const { evaluation, error: pollError } = useEvaluation(pollId);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const stageTimer = setInterval(() => {
      setCurrentStageIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 2400);
    return () => clearInterval(stageTimer);
  }, []);

  useEffect(() => {
    if (hasTriggered.current) return;
    hasTriggered.current = true;

    let isMounted = true;

    async function triggerEvaluation() {
      try {
        const res = await fetch("/api/evaluation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ submissionId }),
        });

        if (!isMounted) return;

        if (res.status === 409) {
          setTimeout(() => {
            if (isMounted) router.replace(`/submissions/${submissionId}/review`);
          }, 2500);
          return;
        }

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setTriggerError(data.error || "Evaluation failed. Please try again.");
          return;
        }

        setCurrentStageIndex(STAGES.length);
        setTimeout(() => {
          if (isMounted) router.replace(`/submissions/${submissionId}/review`);
        }, 800);
      } catch {
        if (isMounted) {
          setPollId(submissionId);
        }
      }
    }

    triggerEvaluation();
    return () => {
      isMounted = false;
    };
  }, [submissionId, router]);

  useEffect(() => {
    if (evaluation) {
      setCurrentStageIndex(STAGES.length);
      const timer = setTimeout(() => {
        router.replace(`/submissions/${submissionId}/review`);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [evaluation, submissionId, router]);

  const error = triggerError || pollError;

  if (error) {
    return (
      <div className="w-full max-w-md space-y-5">
        <div className="border border-rose-500/15 bg-rose-500/[0.04] p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-rose-500 font-semibold">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            Pipeline interrupted
          </div>
          <p className="text-sm text-foreground/70 leading-relaxed font-sans">
            {error}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setTriggerError(null);
                setPollId(null);
                setCurrentStageIndex(0);
                setSeconds(0);
                hasTriggered.current = false;
                router.refresh();
              }}
              className="px-4 py-2 bg-foreground text-background font-mono text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-foreground/90 transition-colors cursor-pointer"
            >
              Retry
            </button>
            <Link
              href={`/submissions/${submissionId}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/50 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              Back
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeStage = STAGES[Math.min(currentStageIndex, STAGES.length - 1)];

  return (
    <div className="w-full max-w-lg space-y-5">
      <div className="space-y-1.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40">
          {companyName}
        </p>
        <h1 className="text-lg font-semibold tracking-tight text-foreground leading-snug">
          {issueTitle}
        </h1>
      </div>

      <PipelineTrack
        stages={STAGES}
        currentStageIndex={currentStageIndex}
      />

      <PipelineStatusTicker
        statusText={activeStage.statusText}
        seconds={seconds}
        filesChangedCount={filesChangedCount}
      />
    </div>
  );
}
