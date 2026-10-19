"use client";

import type { ComponentProps } from "react";
import { usePathname } from "next/navigation";
import { AppNav } from "@/components/layout/AppNav";

type ProtectedShellProps = {
  user: ComponentProps<typeof AppNav>["user"];
  children: React.ReactNode;
};

export function ProtectedShell({ user, children }: ProtectedShellProps) {
  const pathname = usePathname();
  const isEditor = pathname?.includes("/editor");
  const isEvaluating = pathname?.includes("/evaluating");

  if (isEditor || isEvaluating) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-background">
      <AppNav user={user} />
      <div className="flex-1">{children}</div>
    </div>
  );
}
