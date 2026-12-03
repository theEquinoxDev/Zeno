"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export function NotFoundAction() {
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <Link
      href={isAuthenticated ? "/dashboard" : "/"}
      className="group w-full flex items-center justify-center gap-2 px-6 py-3 border border-foreground/15 bg-transparent hover:bg-foreground/[0.04] transition-colors font-mono text-[10px] uppercase tracking-[0.18em] text-primary"
    >
      {isAuthenticated ? "Go to dashboard" : "Return home"}
    </Link>
  );
}
