"use client";

import { useRef } from "react";
import MonacoEditor, { type OnMount } from "@monaco-editor/react";
import {
  MONACO_OPTIONS,
  MONACO_THEME,
  MONACO_THEME_NAME,
  getLanguage,
} from "@/lib/editor/monaco-config";

type Props = {
  path: string;
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
};

export function CodeEditor({ path, value, onChange, readOnly = false }: Props) {
  const monacoRef = useRef<Parameters<OnMount>[1] | null>(null);

  const handleMount: OnMount = (_, monaco) => {
    monacoRef.current = monaco;
    monaco.editor.defineTheme(MONACO_THEME_NAME, MONACO_THEME);
    monaco.editor.setTheme(MONACO_THEME_NAME);
  };

  return (
    <div className="h-full w-full">
      <MonacoEditor
        height="100%"
        language={getLanguage(path)}
        value={value}
        theme={MONACO_THEME_NAME}
        options={{ ...MONACO_OPTIONS, readOnly }}
        onChange={(v) => onChange(v ?? "")}
        onMount={handleMount}
        loading={<EditorSkeleton />}
      />
    </div>
  );
}

function EditorSkeleton() {
  return (
    <div className="h-full w-full bg-black flex flex-col gap-3 p-6 animate-pulse">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="h-3 bg-[#111111] rounded"
          style={{ width: `${40 + ((i * 37) % 50)}%` }}
        />
      ))}
    </div>
  );
}
