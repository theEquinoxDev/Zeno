"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { waitlistEmailSchema } from "@/lib/validation/waitlist";

export type WaitlistStatus = "idle" | "submitting" | "success" | "error";

type WaitlistFormProps = {
  status: WaitlistStatus;
  setStatus: (s: WaitlistStatus) => void;
  setTotalPeople: (n: number) => void;
};

const successTitle = "You are on the waitlist";
const successMessage = "We will email you when access opens.";
const fallbackErrorMessage = "That did not go through. Try again.";

type WaitlistResponse = {
  ok: boolean;
  totalPeople?: number;
  created?: boolean;
  error?: string;
};

export function WaitlistForm({
  status,
  setStatus,
  setTotalPeople,
}: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsedEmail = waitlistEmailSchema.safeParse(email);

    if (!parsedEmail.success) {
      setErrorMessage(
        parsedEmail.error.issues[0]?.message || "Enter a valid email address.",
      );
      setStatus("error");
      return;
    }

    setErrorMessage(null);
    setStatus("submitting");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsedEmail.data }),
      });
      const data = (await res.json()) as WaitlistResponse;

      if (!res.ok || !data.ok || typeof data.totalPeople !== "number") {
        throw new Error(data.error || fallbackErrorMessage);
      }

      setEmail("");
      setTotalPeople(data.totalPeople);
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : fallbackErrorMessage,
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <SurfaceCard
        className="w-full rounded-none px-4 py-4 animate-in fade-in slide-in-from-bottom-4"
        corners={false}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
          <div>
            <p className="text-sm font-semibold text-foreground tracking-wide">
              {successTitle}
            </p>
            <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">
              {successMessage}
            </p>
          </div>
        </div>
      </SurfaceCard>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm" noValidate>
      <label className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-slate-400">
        GET EARLY ACCESS
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <div className="flex-1 min-w-0">
          <div className="flex items-center rounded-none border border-foreground/15 bg-background-dark px-3 py-2.5 transition-all duration-200 focus-within:border-primary/40">
            <input
              type="text"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              disabled={status === "submitting"}
              placeholder="you@google.com"
              className="min-w-0 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-slate-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative flex w-full items-center justify-center overflow-hidden rounded-none border border-foreground/15 bg-background px-4 py-2.5 text-sm font-semibold text-slate-400 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed sm:w-auto sm:shrink-0"
        >
          <span className="absolute inset-0 bg-primary/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover:text-background">
            {status === "submitting" ? "Sending..." : "Join the waitlist"}
          </span>
        </button>
      </div>

      {status === "error" && (
        <p className="mt-3 text-sm font-mono uppercase tracking-[0.18em] text-secondary">
          {errorMessage || fallbackErrorMessage}
        </p>
      )}
    </form>
  );
}
