"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ScoreBreakdown } from "@/lib/ai/types";

type EvaluationData = {
  id: string;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  correctAspects: string;
  specificIssues: string;
  strongerApproach: string;
  alternativeApproach: string;
  interviewPassLikelihood: number;
  interviewPassReasoning: string;
  seniorSolution: string;
  regressionRisks: string;
};

type UseEvaluationReturn = {
  evaluation: EvaluationData | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
};

const POLL_INTERVAL_MS = 3000;
const MAX_POLLS = 60;

export function useEvaluation(submissionId: string | null): UseEvaluationReturn {
  const [evaluation, setEvaluation] = useState<EvaluationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pollCountRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchEvaluation = useCallback(async () => {
    if (!submissionId) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/submissions/${submissionId}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: "Failed to fetch" }));
        setError(body.error || "Failed to fetch evaluation");
        setIsLoading(false);
        return;
      }

      const data = await res.json();

      if (data.evaluation) {
        setEvaluation(data.evaluation);
        setIsLoading(false);
        pollCountRef.current = 0;
        return;
      }

      if (data.status === "EVALUATING" && pollCountRef.current < MAX_POLLS) {
        pollCountRef.current++;
        timerRef.current = setTimeout(fetchEvaluation, POLL_INTERVAL_MS);
      } else {
        setIsLoading(false);
        if (pollCountRef.current >= MAX_POLLS) {
          setError("Evaluation is taking longer than expected. Please refresh.");
        }
      }
    } catch {
      setError("Network error. Please try again.");
      setIsLoading(false);
    }
  }, [submissionId]);

  useEffect(() => {
    pollCountRef.current = 0;
    setEvaluation(null);
    setError(null);

    if (submissionId) {
      fetchEvaluation();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [submissionId, fetchEvaluation]);

  const retry = useCallback(() => {
    pollCountRef.current = 0;
    fetchEvaluation();
  }, [fetchEvaluation]);

  return { evaluation, isLoading, error, retry };
}
