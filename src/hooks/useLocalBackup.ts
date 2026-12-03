"use client";

import { useEffect } from "react";
import { useEditorStore } from "@/stores/editorStore";

const key = (id: string) => `zeno_assignment_${id}`;

export function useLocalBackup(assignmentId: string) {
  const userFiles = useEditorStore((s) => s.userFiles);

  useEffect(() => {
    if (Object.keys(userFiles).length === 0) return;
    try {
      localStorage.setItem(key(assignmentId), JSON.stringify(userFiles));
    } catch {}
  }, [userFiles, assignmentId]);
}

export function readLocalBackup(assignmentId: string): Record<string, string> | null {
  try {
    const raw = localStorage.getItem(key(assignmentId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearLocalBackup(assignmentId: string) {
  try {
    localStorage.removeItem(key(assignmentId));
  } catch {}
}
