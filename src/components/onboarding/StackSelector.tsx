"use client";

import { useState } from "react";
import { Terminal, Code2 } from "lucide-react";
import { getStacksForDiscipline, type StackMeta } from "@/lib/constants/stacks";
import { getDisciplineByKey } from "@/lib/constants/disciplines";
import { SelectionCard } from "./SelectionCard";
import { OnboardingNav } from "./OnboardingNav";
import { OnboardingActionBar } from "./OnboardingActionBar";
import { OnboardingPrimaryButton, OnboardingBackButton } from "./OnboardingButtons";

const ICONS: Record<string, React.ReactNode> = {
  "node-express": <Terminal className="w-4 h-4" />,
  "python-fastapi": <Code2 className="w-4 h-4" />,
};

function getStackMeta(s: StackMeta): string {
  return s.technologies.length > 0 ? `${s.technologies.length} technologies` : "";
}

type Props = {
  userName: string;
  disciplineKey: string;
  onConfirm: (stackKey: string) => void;
  onBack: () => void;
};

export function StackSelector({ userName, disciplineKey, onConfirm, onBack }: Props) {
  const discipline = getDisciplineByKey(disciplineKey);
  const stacks = getStacksForDiscipline(disciplineKey);
  const [selected, setSelected] = useState(
    stacks.find((s) => s.isActive)?.key ?? "",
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
      <OnboardingNav currentStep={2} userName={userName} />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
          <div className="mb-10">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-primary/70 mb-3">
              <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
              Step 02 · Stack Configuration
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-3">
              Select technology stack
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
              <span className="text-foreground font-medium">{discipline?.label ?? disciplineKey}</span> · Choose the runtime and framework ecosystem for your calibration issue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {stacks.map((s) => (
              <SelectionCard
                key={s.key}
                icon={ICONS[s.key] ?? <Terminal className="w-4 h-4" />}
                label={s.label}
                description={s.description}
                badge="Available"
                meta={getStackMeta(s)}
                isActive={s.isActive}
                isSelected={selected === s.key}
                comingSoonLabel={s.comingSoonLabel}
                onSelect={() => setSelected(s.key)}
              />
            ))}
          </div>
        </div>
      </main>

      <OnboardingActionBar
        back={<OnboardingBackButton onClick={onBack} label="Back" />}
        forward={
          <OnboardingPrimaryButton
            onClick={() => selected && onConfirm(selected)}
            disabled={!selected}
          >
            Continue to Assignment Brief
          </OnboardingPrimaryButton>
        }
      />
    </div>
  );
}
