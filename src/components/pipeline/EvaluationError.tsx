import Link from "next/link";
import { AlertCircle, ArrowLeft, RotateCcw } from "lucide-react";

type Props = {
  submissionId: string;
  message: string;
  onRetry: () => void;
};

export function EvaluationError({ submissionId, message, onRetry }: Props) {
  return (
    <div className="w-full max-w-lg border border-secondary/25 bg-secondary/[0.04] p-6 space-y-5">
      <div className="space-y-2">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-secondary font-semibold">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          Couldn&apos;t finish the review
        </div>
        <p className="text-sm text-foreground/75 leading-relaxed font-sans">
          {message}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-background font-mono text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Try again
        </button>

        <Link
          href={`/submissions/${submissionId}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-foreground/15 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/75 hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          <ArrowLeft className="w-3 h-3" />
          View submission
        </Link>
      </div>
    </div>
  );
}
