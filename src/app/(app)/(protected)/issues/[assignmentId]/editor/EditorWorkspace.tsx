"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { useEditorStore } from "@/stores/editorStore";
import { useAutosave } from "@/hooks/useAutosave";
import { useLocalBackup, readLocalBackup } from "@/hooks/useLocalBackup";
import { FileTree } from "@/components/editor/FileTree";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { EditorToolbar } from "@/components/editor/EditorToolbar";
import { IssuePanel } from "@/components/issue/IssuePanel";
import { SubmitModal } from "@/components/editor/SubmitModal";
import {
  computePatches,
  computeUnifiedDiff,
  countDiffLines,
  hasMeaningfulChanges,
} from "@/lib/editor/diff";
import type { EditorData } from "@/types/editor";

type Props = { data: EditorData };

export function EditorWorkspace({ data }: Props) {
  const router = useRouter();
  const hydrate = useEditorStore((s) => s.hydrate);
  const activeFile = useEditorStore((s) => s.activeFile);
  const userFiles = useEditorStore((s) => s.userFiles);
  const baseFiles = useEditorStore((s) => s.baseFiles);
  const openTabs = useEditorStore((s) => s.openTabs);
  const openFile = useEditorStore((s) => s.openFile);
  const closeTab = useEditorStore((s) => s.closeTab);
  const updateFile = useEditorStore((s) => s.updateFile);
  const isDirty = useEditorStore((s) => s.isDirty);
  const changedFiles = useEditorStore((s) => s.changedFiles);

  const setSaveStatus = useEditorStore((s) => s.setSaveStatus);

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const localBackup = readLocalBackup(data.assignmentId);
    const savedState = localBackup ?? data.savedState;
    hydrate(data.baseFiles, savedState);
  }, [data.assignmentId, data.baseFiles, data.savedState, hydrate]);
  const { cancel: cancelAutosave } = useAutosave(data.assignmentId);
  useLocalBackup(data.assignmentId);

  function handleFileSelect(path: string) {
    openFile(path);
  }

  function handleEditorChange(value: string) {
    if (activeFile) updateFile(activeFile, value);
  }

  function handleSubmitClick() {
    if (!isDirty) return;
    const diff = computeUnifiedDiff(baseFiles, userFiles);
    if (!hasMeaningfulChanges(diff)) {
      setSubmitError(
        "No changes detected. Make sure you've modified the file to address the bug.",
      );
      return;
    }
    setSubmitError(null);
    setShowSubmitModal(true);
  }

  async function handleSubmitConfirm() {
    setSubmitting(true);
    cancelAutosave();
    const patches = computePatches(baseFiles, userFiles);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId: data.assignmentId, patches }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error ?? "Submission failed. Please try again.");
        setShowSubmitModal(false);
        return;
      }
      setSaveStatus("saved");
      router.push(`/submissions/${json.submissionId}`);
    } catch {
      setSubmitError("Network error. Your work is saved. Please try again.");
      setShowSubmitModal(false);
    } finally {
      setSubmitting(false);
    }
  }

  const diff = isDirty ? computeUnifiedDiff(baseFiles, userFiles) : "";
  const { added, removed } = diff
    ? countDiffLines(diff)
    : { added: 0, removed: 0 };

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      <EditorToolbar
        assignmentId={data.assignmentId}
        issueTitle={data.issue.title}
        companyName={data.issue.repo.companyName}
        latestSubmissionId={data.latestSubmissionId}
        onSubmit={handleSubmitClick}
      />

      {submitError && (
        <div className="px-4 py-2 bg-secondary/10 border-b border-secondary/20 text-xs text-secondary font-mono">
          {submitError}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-60 shrink-0 bg-black border-r border-[#111111] flex flex-col overflow-hidden">
          <FileTree
            paths={Object.keys(data.baseFiles)}
            activeFile={activeFile}
            dirtyFiles={changedFiles}
            onSelect={handleFileSelect}
          />
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          {openTabs.length > 0 && (
            <div className="flex border-b border-[#111111] bg-black overflow-x-auto shrink-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {openTabs.map((tab) => (
                <div
                  key={tab}
                  className={`flex items-center gap-2 px-3 py-2 text-[11px] font-mono border-r border-[#111111] cursor-pointer shrink-0 group ${
                    tab === activeFile
                      ? "text-slate-200 bg-black"
                      : "text-slate-500 hover:text-slate-300 bg-[#0a0a0a]"
                  }`}
                  onClick={() => openFile(tab)}
                >
                  {tab.split("/").at(-1)}
                  <button
                    aria-label={`Close ${tab}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(tab);
                    }}
                    className="opacity-0 group-hover:opacity-100 hover:text-slate-200 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex-1 overflow-hidden">
            {activeFile ? (
              <CodeEditor
                key={activeFile}
                path={activeFile}
                value={userFiles[activeFile] ?? ""}
                onChange={handleEditorChange}
              />
            ) : (
              <div className="h-full flex items-center justify-center bg-black">
                <p className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
                  Select a file from the left to start reading.
                </p>
              </div>
            )}
          </div>
        </main>

        <aside className="w-88 xl:w-[380px] shrink-0 overflow-hidden">
          <IssuePanel
            issue={data.issue}
            attemptCount={data.attemptCount}
            evaluationsUsedToday={data.evaluationsUsedToday}
          />
        </aside>
      </div>

      {showSubmitModal && (
        <SubmitModal
          filesChanged={changedFiles}
          linesAdded={added}
          linesRemoved={removed}
          evaluationsUsedToday={data.evaluationsUsedToday}
          submitting={submitting}
          onConfirm={handleSubmitConfirm}
          onCancel={() => setShowSubmitModal(false)}
        />
      )}
    </div>
  );
}
