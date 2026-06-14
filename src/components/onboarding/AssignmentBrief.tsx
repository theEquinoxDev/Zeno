import { ArrowRight } from "lucide-react";
import { STACKS, ACTIVE_STACKS } from "@/lib/constants/stacks";

type FirstIssue = {
  title: string;
  surfaceBug: string;
  repo: { companyName: string; productContext: string };
};

type Props = {
  issue: FirstIssue;
  userName: string;
  isPending: boolean;
  onAccept: () => void;
};

export function AssignmentBrief({ issue, userName, isPending, onAccept }: Props) {
  const activeTrack = ACTIVE_STACKS[0];
  const lockedTracks = STACKS.filter((s) => !s.isActive);
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="w-full max-w-lg bg-background border border-foreground/10">
      <div className="flex items-center justify-between px-8 py-5 border-b border-foreground/10">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
          Zeno Platform
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/70">
          Assignment Brief
        </span>
      </div>

      <div className="px-8 pt-7 pb-6 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3">
        <MetaLabel>Issued to</MetaLabel>
        <MetaValue>{userName}</MetaValue>

        <MetaLabel>Date</MetaLabel>
        <MetaValue>{today}</MetaValue>

        <MetaLabel>Track</MetaLabel>
        <div>
          <MetaValue>{activeTrack?.label ?? "Backend Engineering"}</MetaValue>
          {lockedTracks.length > 0 && (
            <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-foreground/30 mt-1">
              {lockedTracks.map((t) => t.label).join(" · ")} — coming soon
            </p>
          )}
        </div>
      </div>

      <div className="mx-8 border-t border-foreground/10 pt-6 pb-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary mb-3">
          Company
        </p>
        <h2 className="text-xl font-semibold text-foreground tracking-tight mb-2">
          {issue.repo.companyName}
        </h2>
        <p className="text-sm text-foreground/55 leading-relaxed">
          {issue.repo.productContext}
        </p>
      </div>

      <div className="mx-8 border-t border-foreground/10 pt-6 pb-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-primary mb-3">
          Your First Assignment
        </p>
        <h3 className="text-base font-medium text-foreground mb-3">
          {issue.title}
        </h3>
        <p className="text-sm text-foreground/55 leading-relaxed">
          {issue.surfaceBug}
        </p>
      </div>

      <div className="px-8 pb-8">
        <button
          onClick={onAccept}
          disabled={isPending}
          className="group w-full flex items-center justify-center gap-2.5 px-6 py-3 border border-foreground/15 bg-transparent hover:bg-foreground/[0.04] transition-colors font-mono text-[10px] uppercase tracking-[0.18em] text-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Initializing…" : "Accept this Assignment"}
          {!isPending && (
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-primary" />
          )}
        </button>

        <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-foreground/25 text-center mt-5">
          More stacks and codebases rolling out soon
        </p>
      </div>
    </div>
  );
}

function MetaLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/35 pt-px">
      {children}
    </span>
  );
}

function MetaValue({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-sm text-foreground font-medium">{children}</span>
  );
}
