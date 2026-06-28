"use client";

import type { ReactNode } from "react";
import { MessageSquareWarning, GitPullRequest } from "lucide-react";
import { SurfaceCard } from "@/components/ui/SurfaceCard";

type CardLabelProps = {
  position: "left" | "right";
  children: ReactNode;
};

function CardLabel({ position, children }: CardLabelProps) {
  const positionClass = position === "left" ? "-left-3" : "-right-3";

  return (
    <div
      className={`absolute -top-3 ${positionClass} text-primary font-mono text-[10px] bg-foreground/5 px-2 py-0.5 border border-primary/30`}
    >
      {children}
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section className="relative z-20 px-[clamp(28px,6vw,56px)] py-32 border-t border-foreground/10">
      <div className="max-w-6xl mx-auto space-y-24 md:pl-6">
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-emerald-500">
            <span className="h-1.5 w-1.5 bg-emerald-500" />
            Flow
          </div>
          <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
            You enter a <span className="text-primary">realistic codebase</span>
            . You get an issue. You try to understand what&apos;s happening. You
            make the fix. You get reviewed on your approach.
          </p>
        </div>

        <div className="relative w-full bg-background-dark border border-foreground/10 p-4 md:p-8 overflow-hidden group">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-primary) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col gap-12">
            <SurfaceCard
              className="w-full md:self-start md:max-w-md p-5 md:ml-12 mt-8"
              hiddenCorners={["top-left"]}
            >
              <CardLabel position="left">1. THE ISSUE</CardLabel>
              <div className="flex gap-3 mb-3 items-start">
                <MessageSquareWarning className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-foreground font-medium text-sm">
                    Duplicate order confirmation emails
                  </h4>
                </div>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed font-mono bg-foreground/10 p-3 border border-foreground/10">
                &quot;Hey, we&apos;ve had 3 customers complain today that they
                received the &apos;Order Confirmed&apos; email twice. It seems
                to only happen during traffic spikes.&quot;
              </p>
            </SurfaceCard>

            <SurfaceCard
              className="w-full md:self-end md:max-w-lg p-5 md:mr-12"
              hiddenCorners={["top-right"]}
            >
              <CardLabel position="right">2. THE CONTEXT</CardLabel>
              <div className="font-mono text-xs text-slate-500 space-y-1 bg-foreground/10 p-4 border border-foreground/10 relative">
                <div className="absolute -left-32 top-8 text-secondary font-mono text-[10px] rotate-[-5deg] pointer-events-none hidden md:block">
                  <span className="bg-foreground/5 px-1 border border-secondary/40">
                    what if DB fails
                    <br />
                    after email sends?
                  </span>
                  <svg
                    className="w-16 h-8 absolute top-4 -right-16 text-secondary/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 50 50"
                  >
                    <path
                      d="M 0 0 Q 30 10 50 40"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  </svg>
                </div>

                <div>
                  <span className="text-slate-600">const</span>{" "}
                  <span className="text-primary">processOrder</span> ={" "}
                  <span className="text-slate-600">async</span> (order){" "}
                  <span className="text-slate-600">{`=> {`}</span>
                </div>
                <div className="pl-4">await db.orders.save(order);</div>
                <div className="pl-4 relative">
                  <div className="absolute -inset-x-2 -inset-y-0.5 bg-secondary/10 border-l border-secondary" />
                  <span className="relative break-all sm:break-normal">
                    await emailService.sendConfirmation(order.id);
                  </span>
                </div>
                <div className="pl-4">return {`{ status: 'success' };`}</div>
                <div>{`}`}</div>
              </div>
            </SurfaceCard>

            <SurfaceCard
              className="w-full md:self-start md:max-w-lg p-5 md:ml-24"
              hiddenCorners={["top-left"]}
            >
              <CardLabel position="left">3. THE REVIEW</CardLabel>
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-sm bg-foreground/10 flex items-center justify-center shrink-0 border border-foreground/10 mt-1">
                  <GitPullRequest className="w-3 h-3 text-slate-500" />
                </div>
                <div className="space-y-2 w-full">
                  <div className="flex justify-between items-center">
                    <h4 className="text-foreground font-medium text-xs">
                      Senior Engineer
                    </h4>
                  </div>
                  <div className="text-slate-500 text-xs leading-relaxed bg-foreground/10 p-3 border border-foreground/10 font-mono">
                    &quot;Moving the email dispatch before the DB transaction
                    commits means we might send an email for an order that fails
                    to save. We need an outbox pattern here.&quot;
                  </div>
                </div>
              </div>
            </SurfaceCard>
          </div>
        </div>
      </div>
    </section>
  );
}
