"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCcw, GitPullRequest, FileCheck } from "lucide-react";
import { useEditorStore } from "@/stores/editorStore";
import { AutosaveIndicator } from "./AutosaveIndicator";
import { clearLocalBackup } from "@/hooks/useLocalBackup";
import { ResetConfirmDialog } from "./ResetConfirmDialog";

type Props = {
  assignmentId: string;
  issueTitle: string;
  companyName: string;
  latestSubmissionId?: string | null;
  onSubmit: () => void;
};

export function EditorToolbar({
  assignmentId,
  issueTitle,
  companyName,
  latestSubmissionId,
  onSubmit,
}: Props) {
  const isDirty = useEditorStore((s) => s.isDirty);
  const resetToBase = useEditorStore((s) => s.resetToBase);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  async function handleReset() {
    setResetting(true);
    try {
      await fetch("/api/editor/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId }),
      });
      resetToBase();
      clearLocalBackup(assignmentId);
    } finally {
      setResetting(false);
      setConfirmReset(false);
    }
  }

  return (
    <>
      <div className="h-11 flex items-center justify-between px-4 border-b border-[#111111] bg-black shrink-0 select-none">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/dashboard"
            className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 hover:text-neutral-300 transition-colors shrink-0"
          >
            Dashboard
          </Link>
          <span className="text-neutral-700 text-xs shrink-0">/</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 shrink-0">
            {companyName}
          </span>
          <span className="text-neutral-700 text-xs shrink-0">/</span>
          <span className="font-mono text-[11px] text-neutral-300 truncate">
            {issueTitle}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0 ml-4">
          <AutosaveIndicator />

          {latestSubmissionId && (
            <Link
              href={`/submissions/${latestSubmissionId}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-300 border border-neutral-800 hover:border-neutral-600 hover:text-white active:scale-[0.98] transition-all"
            >
              <FileCheck className="w-3 h-3 text-emerald-400" />
              Submission
            </Link>
          )}

          <button
            onClick={() => setConfirmReset(true)}
            disabled={!isDirty || resetting}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-400 border border-neutral-800 hover:border-neutral-700 hover:text-neutral-200 active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>

          <button
            onClick={onSubmit}
            disabled={!isDirty}
            className={`inline-flex items-center gap-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] ${
              isDirty
                ? "bg-primary text-background hover:bg-primary/90 shadow-xs cursor-pointer"
                : "text-neutral-600 border border-neutral-800 cursor-not-allowed"
            }`}
          >
            <GitPullRequest className="w-3 h-3" />
            Submit PR
          </button>
        </div>
      </div>

      <ResetConfirmDialog
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={handleReset}
        isResetting={resetting}
      />
    </>
  );
}
