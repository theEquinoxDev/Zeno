"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";

type Props = {
  icon: ReactNode;
  label: string;
  description: string;
  badge: string;
  meta?: string;
  isActive: boolean;
  isSelected: boolean;
  comingSoonLabel?: string;
  onSelect: () => void;
};

export function SelectionCard({
  icon,
  label,
  description,
  badge,
  meta,
  isActive,
  isSelected,
  comingSoonLabel,
  onSelect,
}: Props) {
  return (
    <button
      type="button"
      onClick={isActive ? onSelect : undefined}
      disabled={!isActive}
      className="w-full text-left disabled:cursor-not-allowed group h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <SurfaceCard
        className={`p-6 h-full flex flex-col justify-between transition-all duration-200 border ${
          !isActive
            ? "opacity-45 bg-surface/20 border-foreground/10"
            : isSelected
              ? "bg-primary/[0.04] border-primary/50 shadow-[0_0_0_1px_rgba(21,104,116,0.25)]"
              : "bg-surface/30 border-foreground/15 hover:border-foreground/30 hover:bg-surface/50"
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-5">
            <div
              className={`w-9 h-9 border flex items-center justify-center transition-colors ${
                isActive
                  ? isSelected
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-foreground/10 bg-background text-primary group-hover:border-primary/30"
                  : "border-foreground/10 bg-foreground/5 text-foreground/30"
              }`}
            >
              {icon}
            </div>
            <span
              className={`font-mono text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 border ${
                isActive
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 font-medium"
                  : "border-foreground/10 bg-foreground/5 text-foreground/35"
              }`}
            >
              {isActive ? badge : (comingSoonLabel ?? "Coming soon")}
            </span>
          </div>

          <h3
            className={`text-base font-semibold tracking-tight mb-2 transition-colors ${
              isSelected ? "text-primary" : "text-foreground group-hover:text-primary"
            }`}
          >
            {label}
          </h3>

          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-foreground/10 mt-auto">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/45">
            {meta}
          </span>
          {isActive && (
            <div
              className={`w-4 h-4 border flex items-center justify-center transition-all ${
                isSelected
                  ? "border-primary bg-primary text-background"
                  : "border-foreground/20 bg-background group-hover:border-foreground/40"
              }`}
            >
              {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
            </div>
          )}
        </div>
      </SurfaceCard>
    </button>
  );
}
