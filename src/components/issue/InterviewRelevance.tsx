type InterviewRelevanceProps = {
  relevance: string;
  companies: string[];
};

export function InterviewRelevance({ relevance, companies }: InterviewRelevanceProps) {
  if (!relevance && (!companies || companies.length === 0)) return null;

  return (
    <div className="border border-[#1e1e1e] bg-[#0c0c0c] p-4 space-y-3">
      <h2 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
        Interview relevance
      </h2>

      {companies && companies.length > 0 && (
        <div className="space-y-1.5">
          <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
            Companies that ask this
          </p>
          <div className="flex flex-wrap gap-1.5">
            {companies.map((company) => (
              <span
                key={company}
                className="inline-flex items-center px-2 py-0.5 border border-[#262626] bg-[#141414] font-mono text-[9.5px] uppercase tracking-wider text-neutral-300"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      )}

      {relevance && (
        <p className="text-xs leading-relaxed text-neutral-300 font-sans">
          {relevance}
        </p>
      )}
    </div>
  );
}
