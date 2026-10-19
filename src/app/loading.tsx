export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 selection:bg-primary selection:text-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex items-center justify-center w-10 h-10">
          <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping opacity-30" />
          <div className="w-5 h-5 rounded-full border border-primary/40 border-t-primary animate-spin" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/45">
          Loading
        </span>
      </div>
    </div>
  );
}
