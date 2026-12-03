"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, FileText, Monitor } from "lucide-react";

type Props = {
  assignmentId: string;
  companyName: string;
};

export function MobileEditorBlocker({ assignmentId, companyName }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12 selection:bg-primary selection:text-background">
      <div className="w-full max-w-md border border-foreground/15 bg-surface/30 p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
            <Monitor className="w-3.5 h-3.5 shrink-0" />
            <span>{companyName}</span>
            <span className="text-foreground/25">/</span>
            <span className="text-foreground/55">Desktop only</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground leading-snug">
            A little too much code for that little screen.
          </h1>

          <div className="space-y-3 text-sm text-foreground/70 leading-relaxed font-sans">
            <p>
              We&apos;d love to let you work from here, but some things are just
              easier on a bigger screen.
            </p>
            <p>
              Switch to your laptop or desktop (1024px+) and you&apos;ll have
              the room you need to explore, debug, and get things done.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-background font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied — send it to your laptop
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy workspace link
              </>
            )}
          </button>

          <Link
            href={`/issues/${assignmentId}/preview`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-foreground/15 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/80 hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            Read the bug brief anyway
          </Link>
        </div>

        <div className="pt-2 border-t border-foreground/10 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-foreground/50 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to dashboard
          </Link>
          <span className="font-mono text-[10px] text-foreground/40">
            Min width: 1024px
          </span>
        </div>
      </div>
    </main>
  );
}
