"use client";

import { useState, useRef, useEffect } from "react";
import { Play, RotateCcw } from "lucide-react";
import { NODES, CONNECTIONS } from "./graph/data";
import { NodeElement } from "./graph/NodeElement";
import { ConnectionLine } from "./graph/ConnectionLine";
import { CodePreview } from "./graph/CodePreview";
import { GraphNode } from "./graph/types";

export function HeroCodebaseGraph() {
  const [activeNode, setActiveNode] = useState<GraphNode>(NODES[0]);
  const [status, setStatus] = useState<"idle" | "tracing" | "detected" | "securing" | "secured">("idle");
  const [fixed, setFixed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const width = entry.contentRect.width;
        setScale(width < 640 ? width / 640 : 1);
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  function startTrace() {
    setStatus("tracing");
    setTimeout(() => {
      setStatus(fixed ? "secured" : "detected");
      setActiveNode(NODES[2]);
    }, 2000);
  }

  function handleReset() {
    setFixed(false);
    setStatus("idle");
    setActiveNode(NODES[0]);
  }

  function handleFix() {
    setStatus("securing");
    setTimeout(() => {
      setFixed(true);
      setStatus("secured");
    }, 1500);
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 border border-foreground/10 bg-background-dark p-6 relative">
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/40" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary/40" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary/40" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/40" />

      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">
              Interactive Dependency Graph
            </span>
          </div>

          <div className="flex items-center gap-3">
            {status === "idle" && (
              <button
                onClick={startTrace}
                className="flex items-center gap-1.5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-colors"
              >
                <Play className="w-3 h-3" />
                Run Trace
              </button>
            )}
            {(status === "detected" || status === "securing" || status === "secured") && (
              <button
                disabled={status === "securing"}
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-foreground/45 border border-foreground/10 hover:bg-foreground/5 hover:text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div 
          ref={containerRef} 
          className="relative w-full aspect-video border border-foreground/10 bg-background/40 rounded-sm overflow-hidden hidden lg:flex items-center justify-center select-none"
        >
          <div 
            style={{ width: 640, height: 360, transform: `scale(${scale})`, transformOrigin: "center" }}
            className="relative"
          >
            <svg className="absolute inset-0 w-full h-full">
            {CONNECTIONS.map((conn, idx) => (
              <ConnectionLine
                key={idx}
                conn={conn}
                nodes={NODES}
                status={status}
              />
            ))}
          </svg>

          {NODES.map((node) => {
            const isActive = activeNode.id === node.id;
            const isTarget = !fixed && node.id === "query" && status === "detected";
            const isFixedNode = fixed && node.id === "query" && (status === "securing" || status === "secured");

            return (
              <NodeElement
                key={node.id}
                node={node}
                isActive={isActive}
                isTarget={isTarget}
                isFixed={isFixedNode}
                status={status}
                onClick={() => {
                  if (status !== "tracing" && status !== "securing") {
                    setActiveNode(node);
                  }
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Mobile Fallback Static List */}
      <div className="flex lg:hidden flex-wrap gap-2">
        {NODES.map((node) => {
          const isActive = activeNode.id === node.id;
          const isTarget = !fixed && node.id === "query" && status === "detected";
          const isFixedNode = fixed && node.id === "query" && (status === "securing" || status === "secured");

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
          if (isFixedNode) {
            if (status === "securing") {
              borderStyle = "border-emerald-500/80 bg-emerald-500/20";
              textStyle = "text-emerald-400 font-bold";
            } else {
              borderStyle = "border-emerald-500/60 bg-emerald-500/10";
              textStyle = "text-emerald-400 font-semibold";
            }
          }

          return (
            <button
              key={node.id}
              onClick={() => {
                if (status !== "tracing" && status !== "securing") {
                  setActiveNode(node);
                }
              }}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-1.5 px-3 py-2 border rounded-sm transition-colors text-[10px] uppercase tracking-wider ${borderStyle}`}
            >
              <span className={`font-mono ${textStyle}`}>{node.name.split("/").pop()}</span>
            </button>
          );
        })}
      </div>
    </div>
      <CodePreview
        activeNode={activeNode}
        status={status}
        fixed={fixed}
        onFix={handleFix}
      />
    </div>
  );
}
