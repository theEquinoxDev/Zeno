"use client";

import { useState } from "react";

type FeedbackRatingProps = {
  evaluationId: string;
};

type Phase = "idle" | "selected" | "submitting" | "done";

export function FeedbackRating({ evaluationId }: FeedbackRatingProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [isPositive, setIsPositive] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState("");

  async function handleRate(positive: boolean) {
    if (phase === "submitting" || phase === "done") return;
    setIsPositive(positive);
    setPhase("selected");
  }

  async function handleSubmit() {
    if (isPositive === null || phase === "submitting") return;
    setPhase("submitting");

    try {
      const res = await fetch("/api/evaluation/rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          evaluationId,
          isPositive,
          feedback: feedback.trim() || undefined,
        }),
      });

      if (res.ok) setPhase("done");
    } catch {
      setPhase("selected");
    }
  }

  if (phase === "done") {
    return (
      <div className="flex items-center gap-2 text-sm text-foreground/45">
        <span className="font-mono text-[11px] uppercase tracking-widest">
          Feedback recorded
        </span>
        <span>{isPositive ? "👍" : "👎"}</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <RateButton
          active={isPositive === true}
          disabled={phase === "submitting"}
          onClick={() => handleRate(true)}
          activeClass="border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
          label="👍 Helpful"
        />
        <RateButton
          active={isPositive === false}
          disabled={phase === "submitting"}
          onClick={() => handleRate(false)}
          activeClass="border-rose-400/40 bg-rose-400/10 text-rose-400"
          label="👎 Not helpful"
        />
      </div>

      {(phase === "selected" || phase === "submitting") && (
        <div className="space-y-2">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Optional: tell us more..."
            rows={2}
            className="w-full border border-foreground/10 bg-foreground/5 px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 focus:border-primary/40 focus:outline-none resize-none"
          />
          <button
            onClick={handleSubmit}
            disabled={phase === "submitting"}
            className="border border-foreground/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-foreground/60 transition-colors hover:border-foreground/20 hover:text-foreground disabled:opacity-50"
          >
            {phase === "submitting" ? "Sending..." : "Submit feedback"}
          </button>
        </div>
      )}
    </div>
  );
}

function RateButton({
  active,
  disabled,
  onClick,
  activeClass,
  label,
}: {
  active: boolean;
  disabled: boolean;
  onClick: () => void;
  activeClass: string;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${
        active
          ? activeClass
          : "border-foreground/10 text-foreground/45 hover:border-foreground/20 hover:text-foreground/60"
      }`}
    >
      {label}
    </button>
  );
}
