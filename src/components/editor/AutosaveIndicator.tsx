"use client";

import { useEditorStore } from "@/stores/editorStore";

export function AutosaveIndicator() {
  const saveStatus = useEditorStore((s) => s.saveStatus);

  if (saveStatus === "idle") return null;

  if (saveStatus === "saving") {
    return (
      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
        Saving...
      </span>
    );
  }

  if (saveStatus === "saved") {
    return (
      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-500">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Saved
      </span>
    );
  }

  return (
    <span className="font-mono text-[10px] uppercase tracking-widest text-amber-500">
      Save failed - backed up locally
    </span>
  );
}
