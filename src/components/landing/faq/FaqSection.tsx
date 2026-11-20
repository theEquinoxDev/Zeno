import { faqs } from "./faqData";
import { FaqCard } from "./FaqCard";

export function FaqSection() {
  return (
    <section id="faq" className="relative z-20 border-t border-foreground/10 px-[clamp(28px,6vw,56px)] scroll-mt-20">
      <div className="pt-24 pb-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-[10px] text-primary/60 uppercase tracking-[0.28em]">
          <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
          Common questions
        </div>
        <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Frequently asked <span className="text-primary">questions</span>.
        </h2>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16">
          {faqs.slice(0, 2).map((faq) => (
            <FaqCard key={faq.n} {...faq} />
          ))}
        </div>
      </div>

      <div className="my-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px bg-foreground/10" />
          <span className="font-mono text-[10px] tracking-[0.32em] text-foreground/20 uppercase select-none">
            01 / 05
          </span>
          <div className="flex-1 h-px bg-foreground/10" />
        </div>
      </div>

      <div className="pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-16">
          {faqs.slice(2).map((faq) => (
            <FaqCard key={faq.n} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
