import { AlertTriangle, Check } from "lucide-react";
import { GraphNode } from "./types";

interface CodePreviewProps {
  activeNode: GraphNode;
  status: "idle" | "tracing" | "detected" | "securing" | "secured";
  fixed: boolean;
  onFix: () => void;
}

export function CodePreview({
  activeNode,
  status,
  fixed,
  onFix,
}: CodePreviewProps) {
  return (
    <div className="flex flex-col gap-5 border-l border-foreground/10 pl-0 lg:pl-6 pt-6 lg:pt-0 justify-between">
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="font-mono text-[9px] uppercase tracking-widest text-foreground/40">
            Selected File
          </span>
          <h4 className="text-sm font-semibold text-foreground font-mono">
            {activeNode.name}
          </h4>
        </div>

        <p className="text-xs text-foreground/60 leading-relaxed">
          {activeNode.info}
        </p>

        <div className="border border-foreground/10 bg-background/50 p-3 font-mono text-[10px] leading-relaxed text-foreground/75 overflow-x-auto select-text">
          <pre className="whitespace-pre">
            {fixed ? activeNode.fixedCode : activeNode.code}
          </pre>
        </div>
      </div>

      <div className="border-t border-foreground/10 pt-4 mt-4">
        {status === "tracing" && (
          <div className="flex items-center gap-2 text-foreground/50 font-mono text-[10px]">
            <span className="animate-pulse">Analyzing import references...</span>
          </div>
        )}

        {status === "idle" && (
          <div className="text-foreground/45 font-mono text-[9px] uppercase tracking-widest">
            Ready for tracing.
          </div>
        )}

        {status === "securing" && (
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-[10px]">
            <span className="animate-pulse">Injecting parameterized query values...</span>
          </div>
        )}

        {status === "detected" && activeNode.id === "query" && (
          <div className="space-y-3 bg-secondary/5 border border-secondary/20 p-3 animate-in fade-in duration-300">
            <div className="flex items-center gap-1.5 text-secondary font-mono text-[10px] uppercase font-bold tracking-widest">
              <AlertTriangle className="w-3.5 h-3.5" />
              Vulnerability Traced
            </div>
            <p className="text-[11px] text-foreground/75 leading-relaxed">
              Unescaped user input <code className="bg-secondary/15 px-1 py-0.5 text-secondary">q</code> is interpolated directly into raw SQL. This allows database contents to be leaked via SQL injection.
            </p>
            <button
              onClick={onFix}
              className="w-full text-center py-1 font-mono text-[9px] uppercase tracking-widest bg-secondary text-background hover:bg-secondary/90 transition-colors"
            >
              Parameterize Query
            </button>
          </div>
        )}

        {status === "detected" && activeNode.id !== "query" && (
          <div className="bg-secondary/5 border border-secondary/20 p-3 text-[11px] text-secondary/80 font-mono">
            SQL Injection vulnerability found in <code className="bg-secondary/15 px-1 text-secondary">lib/db/query.ts</code>. Click that node to analyze.
          </div>
        )}

        {status === "secured" && (
          <div className="bg-emerald-500/5 border border-emerald-500/20 p-3 space-y-2 animate-in fade-in duration-300">
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-widest">
              <Check className="w-3.5 h-3.5" />
              Vulnerability Patched
            </div>
            <p className="text-[11px] text-foreground/75 leading-relaxed">
              SQL query is now parameterized. Input values are safely bound, fully mitigating SQLi exploits.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
