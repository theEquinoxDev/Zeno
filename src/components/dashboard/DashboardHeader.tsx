import Link from "next/link";
import { ExternalLink } from "lucide-react";

type DashboardHeaderProps = {
  name: string;
  publicProfileUrl: string;
};

export function DashboardHeader({ name, publicProfileUrl }: DashboardHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-foreground/10 pb-6">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/40">
          Overview
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
          Hey {name}.
        </h1>
      </div>
      <Link
        href={publicProfileUrl}
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground/50 hover:text-primary transition-colors w-fit border border-foreground/10 bg-surface px-3 py-1.5 hover:border-foreground/20"
      >
        <span>Your profile</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </Link>
    </header>
  );
}
