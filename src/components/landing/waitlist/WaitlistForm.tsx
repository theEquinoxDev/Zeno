"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { CtaButton } from "@/components/ui/CtaButton";
import { waitlistEmailSchema } from "@/lib/validation/waitlist";

export type WaitlistStatus = "idle" | "submitting" | "success" | "error";

type WaitlistFormProps = {
  status?: WaitlistStatus;
  setStatus?: (s: WaitlistStatus) => void;
  setTotalPeople?: (n: number) => void;
};

const successTitle = "Welcome to Zeno.";
const successMessage = "Your access invitation is on its way.";
const fallbackErrorMessage = "That did not go through. Try again.";

type WaitlistResponse = {
  ok: boolean;
  totalPeople?: number;
  created?: boolean;
  error?: string;
};

export function WaitlistForm({
  status: controlledStatus,
  setStatus: controlledSetStatus,
  setTotalPeople,
}: WaitlistFormProps = {}) {
  const [internalStatus, setInternalStatus] = useState<WaitlistStatus>("idle");
  const status = controlledStatus ?? internalStatus;
  const setStatus = controlledSetStatus ?? setInternalStatus;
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
      setTotalPeople?.(data.totalPeople);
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
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
        <div className="flex-1 min-w-0">
          <div className="flex items-center rounded-none border border-foreground/15 bg-surface/80 px-3.5 py-2.5 transition-all duration-200 focus-within:border-primary/50 focus-within:bg-surface">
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
              className="min-w-0 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-slate-400 font-sans"
            />
          </div>
        </div>

        <CtaButton
          type="submit"
          disabled={status === "submitting"}
          label={status === "submitting" ? "Submitting..." : "Get started"}
          variant="primary"
          size="md"
          showArrow={true}
          className="w-full sm:w-auto shrink-0"
        />
      </div>

      {status === "error" && (
        <p className="mt-2.5 text-xs font-mono uppercase tracking-[0.18em] text-secondary">
          {errorMessage || fallbackErrorMessage}
        </p>
      )}
    </form>
  );
}
