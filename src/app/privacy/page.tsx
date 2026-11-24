import type { Metadata } from "next";
import { DocLayout, DocSection } from "@/components/layout/DocLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Zeno handles account data, code submissions, AI processing, analytics, and third-party services.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <DocLayout
      eyebrow="Compliance // 01 · Privacy"
      title={
        <>
          Privacy <span className="text-primary">Policy</span>.
        </>
      }
      subtitle="Clear and transparent information about how your data is handled."
      maxWidth="3xl"
    >
      <DocSection index="01 // Principles" title="Core Principles">
        <p>
          We collect only what is necessary to run the platform. Your data is
          never sold or used for advertising.
        </p>
      </DocSection>

      <DocSection index="02 // Collection" title="Information Collection">
        <p>
          We receive your username, avatar, and email from GitHub or Google. We
          also store your code submissions and scores.
        </p>
      </DocSection>

      <DocSection index="03 // Processing" title="Third-Party Processing">
        <p>
          We use AI processing via Vercel AI Gateway for automated review
          feedback, Vercel for hosting, Neon for the database, and Resend for
          emails.
        </p>
      </DocSection>

      <DocSection index="04 // Data Lifecycle" title="Data Retention & Rights">
        <p>
          We keep your data as long as your account is active. Code submissions
          become public after 7 days. Contact us to delete your account.
        </p>
      </DocSection>
    </DocLayout>
  );
}
