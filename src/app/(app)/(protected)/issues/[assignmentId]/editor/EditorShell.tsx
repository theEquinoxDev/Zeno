"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { MobileEditorBlocker } from "@/components/editor/MobileEditorBlocker";
import type { EditorData } from "@/types/editor";

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

const EditorWorkspace = dynamic(
  () => import("./EditorWorkspace").then((mod) => mod.EditorWorkspace),
  { ssr: false },
);

function subscribeDesktop(callback: () => void) {
  const media = window.matchMedia(DESKTOP_MEDIA_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getServerSnapshot(): boolean | null {
  return null;
}

type Props = { data: EditorData };

export function EditorShell({ data }: Props) {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerSnapshot,
  );

  if (isDesktop === null) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!isDesktop) {
    return (
      <MobileEditorBlocker
        assignmentId={data.assignmentId}
        companyName={data.issue.repo.companyName}
      />
    );
  }

  return <EditorWorkspace data={data} />;
}
