import type { ReactNode } from "react";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
};

export function SurfaceCard({
  children,
  className,
}: SurfaceCardProps) {
  const baseClasses = "relative border border-foreground/10 bg-foreground/5";
  const mergedClassName = [baseClasses, className].filter(Boolean).join(" ");

  return (
    <div className={mergedClassName}>
      {children}
    </div>
  );
}

