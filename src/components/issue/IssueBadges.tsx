type IssueBadgesProps = {
  bugType: string;
  concepts: string[];
  maxConcepts?: number;
};

const BUG_TYPE_LABELS: Record<string, string> = {
  LOGIC_ERROR: "Logic",
  ASYNC_ERROR: "Async",
  STATE_MUTATION: "State",
  TYPE_ERROR: "Type",
  EDGE_CASE: "Edge Case",
  PERFORMANCE: "Perf",
  SECURITY: "Security",
  API_CONTRACT: "API",
  ERROR_HANDLING: "Error Handling",
  RACE_CONDITION: "Race Condition",
};

export function IssueBadges({ bugType, concepts, maxConcepts = 3 }: IssueBadgesProps) {
  const displayConcepts = concepts.slice(0, maxConcepts);
  const remaining = concepts.length - maxConcepts;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex items-center px-2 py-0.5 border border-secondary/30 bg-secondary/10 font-mono text-[9px] uppercase tracking-widest text-secondary">
        {BUG_TYPE_LABELS[bugType] ?? bugType}
      </span>

      {displayConcepts.map((concept) => (
        <span
          key={concept}
          className="inline-flex items-center px-2 py-0.5 border border-foreground/10 bg-foreground/5 font-mono text-[9px] uppercase tracking-widest text-foreground/50"
        >
          {concept}
        </span>
      ))}

      {remaining > 0 && (
        <span className="font-mono text-[9px] uppercase tracking-widest text-foreground/30">
          +{remaining}
        </span>
      )}
    </div>
  );
}
