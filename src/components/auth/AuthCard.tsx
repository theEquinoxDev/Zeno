"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import { FaGithub, FaGoogle } from "react-icons/fa";

type Provider = "github" | "google";

export function AuthCard() {
  const [loading, setLoading] = useState<Provider | null>(null);

  async function handleSignIn(provider: Provider) {
    setLoading(provider);
    await signIn(provider, { callbackUrl: "/dashboard" });
  }

  return (
    <div className="bg-background border border-foreground/15 p-7 w-full relative shadow-2xl">
      <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-primary/30" />
      <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-primary/30" />

      <div className="flex items-center gap-2.5 mb-5">
        <span className="h-1.5 w-1.5 bg-emerald-500" />
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-emerald-500">
          Sign in
        </span>
      </div>

      <h1 className="text-xl font-bold text-primary leading-tight mb-1">
        Back to the work.
      </h1>
      <p className="text-xs text-foreground/45 mb-6">Your next session is waiting.</p>

      <button
        onClick={() => handleSignIn("github")}
        disabled={loading !== null}
        className="w-full flex items-center gap-3 px-4 py-3 border border-foreground/15 bg-transparent hover:bg-foreground/[0.04] transition-colors mb-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FaGithub className="w-4 h-4 text-primary shrink-0" />
        <span className="text-sm font-medium text-primary">
          {loading === "github" ? "Redirecting…" : "Continue with GitHub"}
        </span>
      </button>

      <button
        onClick={() => handleSignIn("google")}
        disabled={loading !== null}
        className="w-full flex items-center gap-3 px-4 py-3 border border-foreground/15 bg-transparent hover:bg-foreground/[0.04] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FaGoogle className="w-4 h-4 shrink-0 text-primary" />
        <span className="text-sm font-medium text-primary">
          {loading === "google" ? "Redirecting…" : "Continue with Google"}
        </span>
      </button>

      <p className="mt-5 text-[10px] text-foreground/30 leading-relaxed">
        By signing in, you agree to our{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-foreground/55 transition-colors">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground/55 transition-colors">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
