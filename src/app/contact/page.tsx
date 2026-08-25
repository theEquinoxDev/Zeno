import type { Metadata } from "next";
import { Clock, Mail } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";


const supportEmail = "equinoxdev32@gmail.com";

const contactReasons = [
  {
    title: "Evaluation feedback",
    description:
      "If a review misses important context, include the submission URL and the part of the feedback that felt incorrect.",
  },
  {
    title: "Account and privacy",
    description:
      "For account deletion or data requests, email from the address connected to your GitHub account when possible.",
  },
  {
    title: "Issue quality",
    description:
      "If a repository, task, hint, or difficulty level feels off, send the issue name and what felt unclear.",
  },
];

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Zeno for support, account requests, feedback, and evaluation questions.",
  alternates: {
    canonical: "/contact",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Zeno",
  url: absoluteUrl("/contact"),
  description: metadata.description,
  mainEntity: {
    "@type": "Organization",
    name: siteConfig.name,
    email: supportEmail,
    url: siteConfig.url,
  },
};

export default function ContactPage() {
  return (
    <main className="bg-background min-h-screen text-foreground px-[clamp(28px,6vw,56px)] py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-5xl mx-auto space-y-14">
        <PageHeader
          eyebrow="Contact"
          title="Send the useful context. We will handle the rest."
          subtitle="Use this for support, account requests, evaluation questions, or feedback about a repository simulation."
          className="max-w-2xl"
        />

        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-start">
          <SurfaceCard
            className="p-6 md:p-8"
            cornerClassName="border-primary/40"
          >
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-primary/80">
                  <Mail className="h-4 w-4" />
                  Primary support
                </div>
                <a
                  href={`mailto:${supportEmail}`}
                  className="block text-2xl md:text-[28px] font-semibold leading-tight text-foreground transition-colors hover:text-emerald-500 break-all"
                >
                  {supportEmail}
                </a>
              </div>

              <div className="flex w-fit items-center gap-2.5 border border-foreground/10 bg-foreground/5 px-4 py-2 text-sm text-slate-500">
                <Clock className="h-4 w-4 text-primary/70" />
                <span>Typical response time: 24-48 hours.</span>
              </div>
            </div>
          </SurfaceCard>

          <section className="space-y-6 md:pt-2">
            <h2 className="text-xl font-medium tracking-tight">
              What to include
            </h2>
            <div className="space-y-6">
              {contactReasons.map((reason) => (
                <div
                  key={reason.title}
                  className="relative border-l border-foreground/10 pl-7"
                >
                  <div className="absolute left-0 top-1.5 h-2 w-2 -translate-x-1/2 bg-foreground/20" />
                  <h3 className="font-medium text-foreground mb-1.5">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
