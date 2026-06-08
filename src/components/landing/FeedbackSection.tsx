"use client";

import { useState, type FormEvent } from "react";

type FeedbackStatus = "idle" | "submitting" | "success" | "error";

type FeedbackResponse = {
  ok: boolean;
  error?: string;
};

const fallbackErrorMessage = "That did not go through. Try again.";

export function FeedbackSection() {
  const [message, setMessage] = useState("");
  const [handle, setHandle] = useState("");
  const [status, setStatus] = useState<FeedbackStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedMessage = message.trim();

    if (trimmedMessage.length < 3) {
      setErrorMessage("Write a short note or skip this.");
      setStatus("error");
      return;
    }

    setErrorMessage(null);
    setStatus("submitting");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmedMessage,
          handle: handle.trim() || undefined,
        }),
      });

      const data = (await res.json()) as FeedbackResponse;

      if (!res.ok || !data.ok) {
        throw new Error(data.error || fallbackErrorMessage);
      }

      setMessage("");
      setHandle("");
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : fallbackErrorMessage,
      );
      setStatus("error");
    }
  };

  return (
    <section className="relative z-20 px-[clamp(28px,6vw,56px)] py-16 border-t border-foreground/10">
      <div className="max-w-3xl mx-auto">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-emerald-500">
            <span className="h-1.5 w-1.5 bg-emerald-500" />
            Early feedback
          </div>
          <div className="h-px w-10 bg-slate-800" />
          <p className="text-base text-slate-500 leading-relaxed">
            This is still being built. If something resonates — or doesn&apos;t —
            I want to know before it ships.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4"
          noValidate
        >
          <textarea
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder="Good, bad, or confused - all useful."
            rows={4}
            className="w-full resize-none rounded-none border border-foreground/15 bg-foreground/5 px-3 py-3 text-sm text-foreground outline-none placeholder:text-slate-500 focus:border-primary/40"
            disabled={status === "submitting"}
            aria-label="Your thoughts"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="text"
              value={handle}
              onChange={(event) => setHandle(event.target.value)}
              placeholder="name or handle (optional)"
              className="w-full sm:max-w-xs rounded-none border border-foreground/15 bg-foreground/5 px-3 py-2 text-xs text-foreground outline-none placeholder:text-slate-500 focus:border-primary/40"
              disabled={status === "submitting"}
              aria-label="Name or handle"
            />

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group relative flex w-full items-center justify-center overflow-hidden rounded-none border border-foreground/15 bg-transparent px-4 py-2 text-xs uppercase tracking-[0.22em] font-mono text-slate-500 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed sm:w-auto"
            >
              <span className="absolute inset-0 bg-primary/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover:text-background">
                {status === "submitting" ? "Sending..." : "Send feedback"}
              </span>
            </button>
          </div>

          {status === "success" && (
            <p className="text-[11px] uppercase tracking-[0.18em] font-mono text-slate-400">
              Thanks. Reading these helps more than you think.
            </p>
          )}

          {status === "error" && (
            <p className="text-xs text-secondary">{errorMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
}
