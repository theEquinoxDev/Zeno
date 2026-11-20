import Link from "next/link";
import { LevelBadge } from "./LevelBadge";
import { formatMonthYear } from "@/lib/ui-utils";
import { ExternalLink, Github } from "lucide-react";

type ProfileHeaderProps = {
  displayName: string | null;
  githubUsername: string | null;
  githubAvatarUrl: string | null;
  githubProfileUrl: string | null;
  bio?: string | null;
  currentLevel: string;
  averageScore: number;
  completedIssues: number;
  totalSubmissions: number;
  createdAt: string | Date;
  publicProfileUrl?: string | null;
};

function Avatar({
  url,
  fallback,
}: {
  url: string | null;
  fallback: string;
}) {
  if (url) {
    return (
      <img
        src={url}
        alt={fallback}
        className="h-16 w-16 border border-foreground/10 object-cover rounded-sm"
      />
    );
  }

  return (
    <div className="h-16 w-16 border border-foreground/10 bg-foreground/5 flex items-center justify-center rounded-sm">
      <span className="font-mono text-xl text-foreground/40 font-semibold">
        {fallback[0]?.toUpperCase() ?? "?"}
      </span>
    </div>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-4 text-center">
      <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{value}</p>
    </div>
  );
}

export function ProfileHeader({
  displayName,
  githubUsername,
  githubAvatarUrl,
  githubProfileUrl,
  bio,
  currentLevel,
  averageScore,
  completedIssues,
  totalSubmissions,
  createdAt,
  publicProfileUrl,
}: ProfileHeaderProps) {
  const name = displayName ?? githubUsername ?? "Developer";
  const dateStr = typeof createdAt === "string" ? createdAt : createdAt.toISOString();

  return (
    <section className="border border-foreground/10 bg-surface">
      <div className="p-6 flex flex-col sm:flex-row items-start justify-between gap-6">
        <div className="flex items-start gap-5 min-w-0">
          <div className="shrink-0">
            <Avatar url={githubAvatarUrl} fallback={name} />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight truncate">{name}</h1>
              <LevelBadge level={currentLevel} />
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-foreground/50">
              {githubUsername && (
                <a
                  href={githubProfileUrl ?? `https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>@{githubUsername}</span>
                </a>
              )}
              <span className="text-foreground/20">·</span>
              <span className="uppercase tracking-widest text-[10px]">
                Joined {formatMonthYear(dateStr)}
              </span>
            </div>

            {bio && (
              <p className="text-sm leading-relaxed text-foreground/70 max-w-xl pt-1">
                {bio}
              </p>
            )}
          </div>
        </div>

        {publicProfileUrl && (
          <Link
            href={publicProfileUrl}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-foreground/10 bg-foreground/5 hover:bg-foreground/10 font-mono text-[11px] uppercase tracking-wider text-foreground/70 hover:text-foreground transition-colors shrink-0"
          >
            <span>Public profile</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-3 divide-x divide-foreground/10 border-t border-foreground/10 bg-background/50">
        <StatCell label="Avg score" value={averageScore > 0 ? averageScore.toFixed(1) : "—"} />
        <StatCell label="Issues completed" value={String(completedIssues)} />
        <StatCell label="Patches submitted" value={String(totalSubmissions)} />
      </div>
    </section>
  );
}
