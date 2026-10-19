import { FeedbackRating } from "./FeedbackRating";

type FeedbackSectionProps = {
  evaluationId: string;
};

export function FeedbackSection({ evaluationId }: FeedbackSectionProps) {
  return (
    <section className="border border-foreground/10 bg-surface p-5 space-y-3">
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
        Was this evaluation helpful?
      </h3>
      <p className="text-sm leading-6 text-foreground/50 font-sans">
        Your feedback helps us improve evaluation quality.
      </p>
      <FeedbackRating evaluationId={evaluationId} />
    </section>
  );
}
