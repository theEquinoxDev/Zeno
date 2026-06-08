

const faqsTop = [
  {
    n: "01",
    q: "Why not just contribute to open source directly?",
    a: "You should — eventually. Jumping cold into a 100k-line codebase is how most people quit. Zeno builds the reps first.",
  },
  {
    n: "02",
    q: "Will the codebases actually feel realistic?",
    a: "Real fragmented systems. Weird architecture. Hidden context. No toy apps, no counters.",
  },
];

const faqsBottom = [
  {
    n: "03",
    q: "Is this for beginners?",
    a: "No. Post-tutorial, for developers who can build but can't yet navigate.",
  },
  {
    n: "04",
    q: "What kind of feedback do I get?",
    a: "PR-style review — edge cases, architecture, implications. Not just pass/fail.",
  },
  {
    n: "05",
    q: "Do I need to set up anything locally?",
    a: "No. Read, debug, and fix directly in the browser.",
  },
];

function FaqCard({ n, q, a }: { n: string; q: string; a: string }) {
  return (
    <div className="group flex flex-col gap-3 py-6 border-t border-foreground/10">
      <span className="font-mono text-[10px] tracking-[0.28em] text-primary/40 uppercase">
        {n}
      </span>
      <p className="text-sm md:text-base font-medium text-foreground leading-snug">
        {q}
      </p>
      <p className="text-sm text-slate-500 leading-relaxed max-w-sm">{a}</p>
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="relative z-20 border-t border-foreground/10">
      {/* Section header */}
      <div className="px-[clamp(28px,6vw,56px)] pt-24 pb-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-[10px] text-primary/60 uppercase tracking-[0.28em]">
          <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
          Common questions
        </div>
      </div>

      {/* Top row — 2 FAQs */}
      <div className="px-[clamp(28px,6vw,56px)] max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16">
          {faqsTop.map((faq) => (
            <FaqCard key={faq.n} {...faq} />
          ))}
        </div>
      </div>

      {/* Separator */}
      <div className="px-[clamp(28px,6vw,56px)] my-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px bg-foreground/10" />
          <span className="font-mono text-[10px] tracking-[0.32em] text-foreground/20 uppercase select-none">
            01 — 05
          </span>
          <div className="flex-1 h-px bg-foreground/10" />
        </div>
      </div>

      {/* Bottom row — 3 FAQs */}
      <div className="px-[clamp(28px,6vw,56px)] pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-16">
          {faqsBottom.map((faq) => (
            <FaqCard key={faq.n} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
