import { Check } from "lucide-react";
import { CtaButton } from "@/components/ui/CtaButton";
import { plans } from "./pricingData";

export function PricingSection() {
  return (
    <section id="pricing" className="relative z-20 border-t border-foreground/10 px-[clamp(28px,6vw,56px)] scroll-mt-20">
      <div className="pt-24 pb-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-[10px] text-primary/60 uppercase tracking-[0.28em]">
          <span className="h-1.5 w-1.5 bg-emerald-500 shrink-0" />
          Pricing plans
        </div>
        <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Flexible pricing for <span className="text-primary">developers</span>.
        </h2>
      </div>

      <div className="pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between p-8 border ${
                plan.primary
                  ? "border-primary/40 bg-primary/[0.02]"
                  : "border-foreground/10 bg-surface/10"
              } relative overflow-hidden transition-all duration-300 hover:border-foreground/20`}
            >
              {plan.primary && (
                <div className="absolute top-0 right-0 bg-primary/20 text-primary border-b border-l border-primary/30 px-3 py-1 font-mono text-[9px] uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div>
                <span className="font-mono text-[10px] tracking-[0.28em] text-primary/60 uppercase">
                  {plan.name}
                </span>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-3xl font-semibold leading-none text-foreground tracking-tight">
                    {plan.price !== "Custom" && "₹"}
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
                    / {plan.period}
                  </span>
                </div>

                <p className="mt-4 text-xs text-slate-500 leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>

                <div className="my-6 border-t border-foreground/10" />

                <ul className="space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs text-foreground/80">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <CtaButton
                  href={plan.href}
                  label={plan.cta}
                  variant={plan.primary ? "primary" : "secondary"}
                  size="md"
                  showArrow={true}
                  className="w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
