import type { ReactNode } from "react";

type CardCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
  corners?: boolean;
  cornerClassName?: string;
  hiddenCorners?: CardCorner[];
};

export function SurfaceCard({
  children,
  className,
  corners = true,
  cornerClassName = "border-primary/50",
  hiddenCorners = [],
}: SurfaceCardProps) {
  const baseClasses = "relative border border-foreground/10 bg-foreground/5";
  const mergedClassName = [baseClasses, className].filter(Boolean).join(" ");

  return (
    <div className={mergedClassName}>
      {corners && (
        <div className="pointer-events-none absolute inset-0">
          {!hiddenCorners.includes("top-left") && (
            <div
              className={`absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 ${cornerClassName}`}
            />
          )}
          {!hiddenCorners.includes("top-right") && (
            <div
              className={`absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 ${cornerClassName}`}
            />
          )}
          {!hiddenCorners.includes("bottom-left") && (
            <div
              className={`absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 ${cornerClassName}`}
            />
          )}
          {!hiddenCorners.includes("bottom-right") && (
            <div
              className={`absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 ${cornerClassName}`}
            />
          )}
        </div>
      )}
      {children}
    </div>
  );
}
