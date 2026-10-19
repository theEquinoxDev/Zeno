type Props = {
  statusText: string;
  seconds: number;
  filesChangedCount: number;
};

export function PipelineStatusTicker({
  statusText,
  seconds,
  filesChangedCount,
}: Props) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-foreground/50 pt-1">
      <div className="flex items-center gap-2 min-w-0">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        <span className="truncate">{statusText}</span>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span>{filesChangedCount} {filesChangedCount === 1 ? "file" : "files"}</span>
        <span className="text-foreground/20">·</span>
        <span className="tabular-nums text-foreground/70">{mins}:{secs}</span>
      </div>
    </div>
  );
}
