"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

const faqs = [
  {
    q: "Why wouldn't I just contribute to open source directly?",
    a: "You should. Open source is amazing. But jumping into a 100k-line repo as your first step out of tutorial hell can be paralyzing. We provide real-world issues in realistic codebases, but with safety nets—like targeted environments and feedback—so you can build the muscle memory first.",
  },
  {
    q: "Will the codebases actually feel realistic?",
    a: "Yes. No more 'todo apps' or 'counters'. You'll step into messy, fragmented systems with weird architectural choices, hidden context, and legacy code. Just like a real job.",
  },
  {
    q: "Is this beginner friendly?",
    a: "Not really. If you're still learning basic syntax or how a framework works, stick to tutorials. This is for the gap between 'I know how to build a project from scratch' and 'I know how to navigate someone else's codebase'.",
  },
  {
    q: "What kind of feedback do I get?",
    a: "When you submit a fix, you get reviewed as if you're opening a PR at a real company. You'll get feedback on edge cases you missed, performance implications, and architectural decisions. It's not just 'does it pass the tests'.",
  },
  {
    q: "Will I need to set up projects locally?",
    a: "Not initially. You can read, debug, and fix issues directly in the browser environment, allowing you to focus purely on the code and context rather than debugging local environments.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative z-20 px-[clamp(28px,6vw,56px)] py-32 border-t border-slate-900/50">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3 md:pt-8">
          <div className="flex items-center gap-3 font-mono text-xs text-primary/80 uppercase tracking-widest md:sticky md:top-32">
            <span className="h-1.5 w-1.5 bg-emerald-500" />[ Frequent Queries ]
          </div>
        </div>

        <div className="md:w-2/3 flex flex-col gap-2 md:pl-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="group">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left py-4 flex items-start gap-4 hover:bg-foreground/5 px-4 -mx-4 rounded-none transition-colors"
              >
                <ChevronRight
                  className={`w-4 h-4 mt-1 shrink-0 text-slate-600 transition-transform ${openIndex === idx ? "rotate-90 text-primary" : ""}`}
                />
                <div className="flex flex-col gap-3">
                  <span
                    className={`font-medium text-base md:text-lg transition-colors ${openIndex === idx ? "text-primary" : "text-slate-400"}`}
                  >
                    {faq.q}
                  </span>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${openIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <p className="text-slate-500 leading-relaxed text-sm md:text-base font-mono bg-foreground/5 p-4 border border-foreground/10">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
