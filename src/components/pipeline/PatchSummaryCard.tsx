import { FileCode2 } from "lucide-react";

type Props = {
  filesChanged: string[];
  linesAdded: number;
  linesRemoved: number;
};

export function PatchSummaryCard({
  filesChanged,
  linesAdded,
  linesRemoved,
}: Props) {
  const fileCount = filesChanged.length;

  return (
    <div className="border border-foreground/10 bg-surface/30">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-foreground/10">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
          {fileCount} {fileCount === 1 ? "file" : "files"} in your patch
        </span>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-emerald-500">+{linesAdded}</span>
          <span className="text-secondary">-{linesRemoved}</span>
        </div>
      </div>

      {fileCount > 0 && (
        <ul className="divide-y divide-foreground/[0.06]">
          {filesChanged.slice(0, 5).map((filePath) => (
            <li
              key={filePath}
              className="flex items-center gap-2.5 px-4 py-2 font-mono text-[11.5px] text-foreground/75"
            >
              <FileCode2 className="w-3.5 h-3.5 text-primary/70 shrink-0" />
              <span className="truncate">{filePath}</span>
            </li>
          ))}
          {fileCount > 5 && (
            <li className="px-4 py-2 font-mono text-[10.5px] text-foreground/45">
              +{fileCount - 5} more {fileCount - 5 === 1 ? "file" : "files"}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
