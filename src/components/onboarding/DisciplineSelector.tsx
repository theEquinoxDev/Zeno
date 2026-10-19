"use client";

import { useState } from "react";
import { Server, Layout, BarChart2, Smartphone } from "lucide-react";
import { DISCIPLINES, type DisciplineMeta } from "@/lib/constants/disciplines";
import { getActiveStacksForDiscipline } from "@/lib/constants/stacks";
import { SelectionCard } from "./SelectionCard";
import { OnboardingNav } from "./OnboardingNav";
import { OnboardingActionBar } from "./OnboardingActionBar";
import { OnboardingPrimaryButton } from "./OnboardingButtons";

const ICONS: Record<string, React.ReactNode> = {
  backend: <Server className="w-4 h-4" />,
  frontend: <Layout className="w-4 h-4" />,
  data: <BarChart2 className="w-4 h-4" />,
  mobile: <Smartphone className="w-4 h-4" />,
};

function getDisciplineMeta(d: DisciplineMeta): string {
  if (!d.isActive) return "In development";
  const count = getActiveStacksForDiscipline(d.key).length;
  return `${count} active stack${count !== 1 ? "s" : ""}`;
}

type Props = {
  userName: string;
  onConfirm: (disciplineKey: string) => void;
};

export function DisciplineSelector({ userName, onConfirm }: Props) {
  const [selected, setSelected] = useState(
    DISCIPLINES.find((d) => d.isActive)?.key ?? "",
  );

  return (
    <div
      className="min-h-screen bg-background flex flex-col selection:bg-primary selection:text-background"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(21,104,116,0.07) 1px, transparent 0)",
        backgroundSize: "36px 36px",
      }}
    >
      <OnboardingNav currentStep={1} userName={userName} />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
          <div className="mb-10">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/70 mb-3">
              <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
              Step 01 · Discipline Track
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-3">
              Select your engineering discipline
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
              Welcome, <span className="text-foreground font-medium">{userName}</span>. Choose the primary architectural domain you want to practice in real codebases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DISCIPLINES.map((d) => (
              <SelectionCard
                key={d.key}
                icon={ICONS[d.key]}
                label={d.label}
                description={d.description}
                badge="Active Track"
                meta={getDisciplineMeta(d)}
                isActive={d.isActive}
                isSelected={selected === d.key}
                comingSoonLabel={d.comingSoonLabel}
                onSelect={() => setSelected(d.key)}
              />
            ))}
          </div>
        </div>
      </main>

      <OnboardingActionBar
        forward={
          <OnboardingPrimaryButton
            onClick={() => selected && onConfirm(selected)}
            disabled={!selected}
          >
            Continue to Stack Selection
          </OnboardingPrimaryButton>
        }
      />
    </div>
  );
}
