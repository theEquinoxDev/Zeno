import Link from "next/link";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { LevelBadge } from "@/components/profile/LevelBadge";
import { IssueBadges } from "./IssueBadges";

type IssueCardProps = {
  id: string;
  title: string;
  companyName: string;
  difficulty: string;
  bugType: string;
  concepts: string[];
  assignmentId?: string;
};

export function IssueCard({
  id,
  title,
  companyName,
  difficulty,
  bugType,
  concepts,
  assignmentId,
}: IssueCardProps) {
  const href = assignmentId ? `/issues/${assignmentId}/editor` : `/issues/${id}`;

  return (
    <Link href={href} className="block group">
      <SurfaceCard className="p-5 transition-colors group-hover:border-foreground/20">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/40">
              {companyName}
            </p>
            <h3 className="text-sm font-medium leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {title}
            </h3>
          </div>
          <LevelBadge level={difficulty} />
        </div>
        <div className="mt-3">
          <IssueBadges bugType={bugType} concepts={concepts} />
        </div>
      </SurfaceCard>
    </Link>
  );
}
