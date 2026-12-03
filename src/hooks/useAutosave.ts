"use client";

import { useCallback, useEffect, useRef } from "react";
import { useEditorStore } from "@/stores/editorStore";
import { createAutosaver } from "@/lib/editor/autosave";

export function useAutosave(assignmentId: string) {
  const userFiles = useEditorStore((s) => s.userFiles);
  const baseFiles = useEditorStore((s) => s.baseFiles);
  const setSaveStatus = useEditorStore((s) => s.setSaveStatus);

  const autosaverRef = useRef(createAutosaver(assignmentId, setSaveStatus));
  const isFirstRender = useRef(true);

  useEffect(() => {
    autosaverRef.current = createAutosaver(assignmentId, setSaveStatus);
    return () => autosaverRef.current.cancel();
  }, [assignmentId, setSaveStatus]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    autosaverRef.current.schedule(baseFiles, userFiles);
  }, [userFiles, baseFiles]);

  const cancel = useCallback(() => {
    autosaverRef.current.cancel();
  }, []);

  return { cancel };
}
