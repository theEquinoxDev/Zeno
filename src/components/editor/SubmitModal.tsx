"use client";

import { X, ArrowRight } from "lucide-react";

type Props = {
  filesChanged: string[];
  linesAdded: number;
  linesRemoved: number;
  evaluationsUsedToday: number;
  submitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function SubmitModal({
  filesChanged,
  linesAdded,
  linesRemoved,
  evaluationsUsedToday,
  submitting,
  onConfirm,
  onCancel,
}: Props) {
  const remaining = Math.max(0, 5 - evaluationsUsedToday);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-sm">
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <h2 className="font-mono text-xs uppercase tracking-widest text-slate-200">
            Submit your PR
          </h2>
          <button onClick={onCancel} className="text-slate-500 hover:text-slate-300 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="space-y-1">
            <p className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
              {filesChanged.length} {filesChanged.length === 1 ? "file" : "files"} changed
            </p>
            {filesChanged.map((f) => (
              <p key={f} className="font-mono text-[11px] text-primary pl-2">
                {f}
              </p>
            ))}
          </div>

          <div className="flex gap-4 font-mono text-[11px]">
            <span className="text-emerald-500">+{linesAdded} lines</span>
            <span className="text-secondary">−{linesRemoved} lines</span>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <p className="text-xs text-slate-400 leading-relaxed">
              You&apos;ll receive a code review from our senior engineer. This
              uses <span className="text-slate-200">1</span> of your{" "}
              <span className="text-slate-200">{remaining}</span> remaining
              daily evaluations.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 p-4 border-t border-slate-800">
          <button
            onClick={onCancel}
            className="px-4 py-2 font-mono text-[10px] uppercase tracking-widest border border-slate-700/60 text-slate-300 hover:border-slate-600 hover:text-slate-100 transition-all active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={submitting}
            className="group px-5 py-2 font-mono text-[10px] uppercase tracking-widest bg-primary text-background hover:bg-primary/90 disabled:opacity-50 transition-all active:scale-[0.98] inline-flex items-center gap-2 shadow-xs"
          >
            <span>{submitting ? "Submitting..." : "Submit for review"}</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
