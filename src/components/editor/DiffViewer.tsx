"use client";

import { FileCode } from "lucide-react";

type DiffViewerProps = {
  diffContent: string;
};

type ParsedDiffFile = {
  path: string;
  lines: Array<{
    type: "add" | "del" | "chunk" | "context";
    text: string;
    oldNum?: number;
    newNum?: number;
  }>;
  addedCount: number;
  removedCount: number;
};

function parseDiff(diff: string): ParsedDiffFile[] {
  const files: ParsedDiffFile[] = [];
  let currentFile: ParsedDiffFile | null = null;
  let oldLine = 0;
  let newLine = 0;

  for (const rawLine of diff.split("\n")) {
    if (rawLine.startsWith("Index: ") || rawLine.startsWith("diff --git")) {
      const path = rawLine.replace(/^(Index: |diff --git a\/)/, "").split(" ")[0];
      currentFile = { path, lines: [], addedCount: 0, removedCount: 0 };
      files.push(currentFile);
      continue;
    }

    if (rawLine.startsWith("--- ") || rawLine.startsWith("+++ ") || rawLine.startsWith("===")) {
      if (!currentFile && (rawLine.startsWith("--- ") || rawLine.startsWith("+++ "))) {
        const path = rawLine.slice(4).replace(/^[ab]\//, "").trim();
        if (path && path !== "/dev/null") {
          currentFile = { path, lines: [], addedCount: 0, removedCount: 0 };
          files.push(currentFile);
        }
      }
      continue;
    }

    if (rawLine.startsWith("@@")) {
      if (!currentFile) {
        currentFile = { path: "Changes", lines: [], addedCount: 0, removedCount: 0 };
        files.push(currentFile);
      }
      const match = rawLine.match(/@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
      if (match) {
        oldLine = parseInt(match[1], 10);
        newLine = parseInt(match[2], 10);
      }
      currentFile.lines.push({ type: "chunk", text: rawLine });
      continue;
    }

    if (!currentFile) {
      currentFile = { path: "Changes", lines: [], addedCount: 0, removedCount: 0 };
      files.push(currentFile);
    }

    if (rawLine.startsWith("+")) {
      currentFile.addedCount++;
      currentFile.lines.push({
        type: "add",
        text: rawLine.slice(1),
        newNum: newLine++,
      });
    } else if (rawLine.startsWith("-")) {
      currentFile.removedCount++;
      currentFile.lines.push({
        type: "del",
        text: rawLine.slice(1),
        oldNum: oldLine++,
      });
    } else {
      currentFile.lines.push({
        type: "context",
        text: rawLine.startsWith(" ") ? rawLine.slice(1) : rawLine,
        oldNum: oldLine++,
        newNum: newLine++,
      });
    }
  }

  return files.length > 0
    ? files
    : [{ path: "Changes", lines: [{ type: "context", text: diff }], addedCount: 0, removedCount: 0 }];
}

export function DiffViewer({ diffContent }: DiffViewerProps) {
  const parsedFiles = parseDiff(diffContent);

  return (
    <section className="space-y-4">
      {parsedFiles.map((file, fileIdx) => (
        <div
          key={fileIdx}
          className="border border-[#30363d] bg-[#0d1117] rounded-none overflow-hidden shadow-xs"
        >
          <div className="border-b border-[#30363d] bg-[#161b22] px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileCode className="w-3.5 h-3.5 text-[#58a6ff] shrink-0" />
              <span className="font-mono text-xs text-[#e6edf3] font-medium truncate">
                {file.path}
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] shrink-0">
              {file.addedCount > 0 && (
                <span className="text-[#3fb950] font-semibold">
                  +{file.addedCount}
                </span>
              )}
              {file.removedCount > 0 && (
                <span className="text-[#f85149] font-semibold">
                  -{file.removedCount}
                </span>
              )}
            </div>
          </div>

          <div className="overflow-x-auto font-mono text-xs leading-relaxed max-h-[640px]">
            {file.lines.map((line, lineIdx) => {
              if (line.type === "chunk") {
                return (
                  <div
                    key={lineIdx}
                    className="bg-[#131d2e] text-[#58a6ff] px-4 py-1 text-[11px] select-none border-y border-[#1f293d]"
                  >
                    {line.text}
                  </div>
                );
              }

              if (line.type === "add") {
                return (
                  <div
                    key={lineIdx}
                    className="flex items-start bg-[#033a16]/75 border-l-2 border-[#3fb950] py-0.5 px-3"
                  >
                    <span className="w-10 text-right pr-3 select-none text-[#3fb950]/80 shrink-0 text-[11px] mt-0.5">
                      {line.newNum ?? ""}
                    </span>
                    <span className="select-none font-bold mr-2.5 text-[#3fb950] shrink-0">
                      +
                    </span>
                    <pre className="font-mono text-[#e6edf3] whitespace-pre-wrap break-all flex-1 m-0">
                      {line.text}
                    </pre>
                  </div>
                );
              }

              if (line.type === "del") {
                return (
                  <div
                    key={lineIdx}
                    className="flex items-start bg-[#490202]/75 border-l-2 border-[#f85149] py-0.5 px-3"
                  >
                    <span className="w-10 text-right pr-3 select-none text-[#f85149]/80 shrink-0 text-[11px] mt-0.5">
                      {line.oldNum ?? ""}
                    </span>
                    <span className="select-none font-bold mr-2.5 text-[#f85149] shrink-0">
                      -
                    </span>
                    <pre className="font-mono text-[#e6edf3] whitespace-pre-wrap break-all flex-1 m-0">
                      {line.text}
                    </pre>
                  </div>
                );
              }

              return (
                <div
                  key={lineIdx}
                  className="flex items-start py-0.5 px-3 text-[#c9d1d9] border-l-2 border-transparent hover:bg-[#161b22]/40"
                >
                  <span className="w-10 text-right pr-3 select-none text-[#484f58] shrink-0 text-[11px] mt-0.5">
                    {line.newNum ?? line.oldNum ?? ""}
                  </span>
                  <span className="select-none mr-2.5 opacity-0 shrink-0"> </span>
                  <pre className="font-mono whitespace-pre-wrap break-all flex-1 m-0">
                    {line.text}
                  </pre>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
