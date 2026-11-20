import type { editor } from "monaco-editor";

export const MONACO_THEME_NAME = "zeno-dark";

export const MONACO_THEME: editor.IStandaloneThemeData = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "comment", foreground: "6A9955", fontStyle: "italic" },
    { token: "keyword", foreground: "569CD6" },
    { token: "string", foreground: "CE9178" },
    { token: "number", foreground: "B5CEA8" },
    { token: "type", foreground: "4EC9B0" },
    { token: "class", foreground: "4EC9B0" },
    { token: "function", foreground: "DCDCAA" },
    { token: "variable", foreground: "9CDCFE" },
    { token: "identifier", foreground: "9CDCFE" },
    { token: "operator", foreground: "D4D4D4" },
  ],
  colors: {
    "editor.background": "#000000",
    "editor.foreground": "#D4D4D4",
    "editor.lineHighlightBackground": "#111111",
    "editor.selectionBackground": "#264F78",
    "editorLineNumber.foreground": "#858585",
    "editorLineNumber.activeForeground": "#C6C6C6",
    "editorCursor.foreground": "#AEAFAD",
    "editor.inactiveSelectionBackground": "#3A3D41",
    "editorIndentGuide.background1": "#404040",
    "editorIndentGuide.activeBackground1": "#707070",
    "scrollbarSlider.background": "#79797940",
    "scrollbarSlider.hoverBackground": "#64646450",
  },
};

const EXT_LANGUAGE_MAP: Record<string, string> = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  json: "json",
  md: "markdown",
  css: "css",
  html: "html",
  py: "python",
  go: "go",
  sh: "shell",
  yaml: "yaml",
  yml: "yaml",
};

export function getLanguage(path: string): string {
  const ext = path.split(".").pop() ?? "";
  return EXT_LANGUAGE_MAP[ext] ?? "plaintext";
}

export const MONACO_OPTIONS: editor.IStandaloneEditorConstructionOptions = {
  fontFamily: '"IBM Plex Mono", "Fira Code", monospace',
  fontSize: 13,
  lineHeight: 22,
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  wordWrap: "on",
  renderLineHighlight: "line",
  smoothScrolling: true,
  cursorBlinking: "smooth",
  cursorSmoothCaretAnimation: "on",
  padding: { top: 16, bottom: 16 },
  renderWhitespace: "none",
  bracketPairColorization: { enabled: true },
  guides: { indentation: true },
  scrollbar: {
    vertical: "hidden",
    horizontal: "hidden",
  },
};
