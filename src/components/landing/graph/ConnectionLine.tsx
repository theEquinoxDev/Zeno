import { GraphNode, GraphConnection } from "./types";

interface ConnectionLineProps {
  conn: GraphConnection;
  nodes: GraphNode[];
  status: "idle" | "tracing" | "detected" | "securing" | "secured";
}

export function ConnectionLine({
  conn,
  nodes,
  status,
}: ConnectionLineProps) {
  const fromNode = nodes.find((n) => n.id === conn.from);
  const toNode = nodes.find((n) => n.id === conn.to);

  if (!fromNode || !toNode) {
    return null;
  }

  const isBrokenLink =
    ((conn.from === "search" && conn.to === "query") ||
      (conn.from === "query" && conn.to === "db"));

  let strokeColor = "var(--color-slate-800)";
  let flowColor = "";
  let flowDuration = "2s";
  let showFlow = false;

  if (status === "tracing") {
    strokeColor = "var(--color-primary)";
    flowColor = "var(--color-primary)";
    flowDuration = "1.8s";
    showFlow = true;
  } else if (status === "detected" && isBrokenLink) {
    strokeColor = "var(--color-secondary)";
    flowColor = "var(--color-secondary)";
    flowDuration = "1.4s";
    showFlow = true;
  } else if (status === "securing") {
    strokeColor = "var(--color-emerald-500)";
    flowColor = "var(--color-emerald-500)";
    flowDuration = "0.8s";
    showFlow = true;
  } else if (status === "secured") {
    strokeColor = isBrokenLink ? "var(--color-emerald-500)" : "var(--color-slate-800)";
    flowColor = "var(--color-emerald-500)";
    flowDuration = "2s";
    showFlow = isBrokenLink;
  }

  return (
    <g>
      <line
        x1={`${fromNode.x}%`}
        y1={`${fromNode.y}%`}
        x2={`${toNode.x}%`}
        y2={`${toNode.y}%`}
        stroke={strokeColor}
        strokeWidth="1.5"
        className="transition-colors duration-500 opacity-40"
      />
      {showFlow && (
        <line
          x1={`${fromNode.x}%`}
          y1={`${fromNode.y}%`}
          x2={`${toNode.x}%`}
          y2={`${toNode.y}%`}
          stroke={flowColor}
          strokeWidth="1.5"
          strokeDasharray="6,6"
          className="opacity-75 transition-colors duration-500"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="24;0"
            dur={flowDuration}
            repeatCount="indefinite"
          />
        </line>
      )}
    </g>
  );
}
