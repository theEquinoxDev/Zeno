import { FileCode } from "lucide-react";
import { GraphNode } from "./types";

interface NodeElementProps {
  node: GraphNode;
  isActive: boolean;
  isTarget: boolean;
  isFixed: boolean;
  status: "idle" | "tracing" | "detected" | "securing" | "secured";
  onClick: () => void;
}

export function NodeElement({
  node,
  isActive,
  isTarget,
  isFixed,
  status,
  onClick,
}: NodeElementProps) {
  let borderStyle = "border-foreground/15";
  let textStyle = "text-foreground/60";

  if (isActive) {
    borderStyle = "border-primary/60 bg-primary/5";
    textStyle = "text-primary";
  }
  if (isTarget) {
    borderStyle = "border-secondary/60 bg-secondary/10 animate-pulse";
    textStyle = "text-secondary font-semibold";
  }
  if (isFixed) {
    if (status === "securing") {
      borderStyle = "border-emerald-500/80 bg-emerald-500/20";
      textStyle = "text-emerald-400 font-bold";
    } else {
      borderStyle = "border-emerald-500/60 bg-emerald-500/10";
      textStyle = "text-emerald-400 font-semibold";
    }
  }

  const showPing = isFixed && (status === "securing" || status === "secured");

  return (
    <div
      style={{
        position: "absolute",
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      className="relative flex items-center justify-center"
    >
      {showPing && (
        <span className="absolute w-24 h-24 border-2 border-emerald-500 rounded-full animate-ping pointer-events-none opacity-40" />
      )}
      <button
        onClick={onClick}
        className={`flex flex-col items-center gap-1.5 px-3 py-2 border rounded-none shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 bg-background ${borderStyle}`}
      >
        <FileCode className="w-4 h-4 shrink-0 opacity-70" />
        <span className={`font-mono text-[9px] uppercase tracking-wider ${textStyle}`}>
          {node.name.split("/").pop()}
        </span>
      </button>
    </div>
  );
}
