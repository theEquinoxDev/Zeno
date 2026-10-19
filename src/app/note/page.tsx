import type { Metadata } from "next";
import { DocLayout } from "@/components/layout/DocLayout";
import { CtaButton } from "@/components/ui/CtaButton";

export const metadata: Metadata = {
  title: "Founder's Note",
  description:
    "A personal note from the founder on reading code you did not write and preparing for open source.",
  alternates: {
    canonical: "/note",
  },
};

export default function FounderNotePage() {
  return (
    <DocLayout
      eyebrow="Dispatch 001 // Origin Note // Bengaluru"
      title={
        <>
          On reading code you <span className="text-primary">did not write</span>.
        </>
      }
      subtitle="A personal note on why Zeno exists, the gap after tutorials, and preparing for open source."
      maxWidth="3xl"
    >
      <article className="space-y-8">
        <div className="space-y-6 text-base sm:text-lg text-foreground/80 leading-[1.8] font-sans">
          <p>
            Most of us learn to program by building from a blank canvas. We
            start with an empty directory, install our preferred tools, and
            make every architectural decision ourselves. When something breaks,
            we know where to look because we wrote every single line.
          </p>

          <p>
            The moment you transition into professional work or try contributing
            to open source, that environment changes completely.
          </p>

          <p>
            Suddenly, you are dropped into an existing codebase. There are
            hundreds of files, unfamiliar conventions, and architectural
            trade-offs made across several years. Documentation is rarely
            complete, and nobody has hours to walk you through every module.
          </p>

          <p>
            People often give advice like: &quot;Just go contribute to open
            source.&quot;
          </p>

          <p>
            Open source is incredible, and it remains the gold standard for real
            software development. But jumping straight into an active repository
            can be daunting. Maintainers are busy, issues move quickly, and it is
            hard to know where to begin without feeling like you are in the way.
          </p>

          <p className="text-foreground font-semibold text-xl pt-2">
            Zeno is not an alternative to open source. It is the step you take
            before you go there.
          </p>

          <p>
            I wanted to build a place where developers could practice navigating
            unfamiliar architectures without the anxiety of a public pull
            request or a ticking work deadline. A calibrated environment where
            you can explore realistic systems, diagnose production bugs,
            understand why decisions were made, and build genuine debugging
            instincts.
          </p>

          <div className="my-8 border-l-2 border-primary/60 pl-6 py-2 bg-primary/[0.03]">
            <blockquote className="text-lg sm:text-xl font-medium text-foreground italic leading-relaxed">
              &quot;Software engineering is rarely about writing code from
              scratch. Most of your career is spent understanding, extending,
              and fixing systems that already exist.&quot;
            </blockquote>
          </div>

          <p>
            Once you realize that reading unfamiliar code is simply a skill you
            can practice, the intimidation disappears. You start to see large
            systems not as obstacles, but as puzzles designed to be understood.
          </p>

          <p>
            That is what we are building here. When you finish your practice on
            Zeno, go out and contribute to open source with confidence. Submit
            that first PR. Join that engineering team. You will be ready.
          </p>
        </div>

        <div className="pt-8 border-t border-foreground/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-serif italic text-2xl text-foreground mb-1 tracking-wide">
              Aditya
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              Founder, Zeno
            </p>
          </div>

          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/35 text-left sm:text-right">
            <div>Zeno Engineering Workspace</div>
            <div>Built for reality</div>
          </div>
        </div>

        <div className="mt-8 p-6 border border-foreground/10 bg-surface/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Ready to practice on real systems?
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Join developers preparing for production codebases and open source.
            </p>
          </div>
          <CtaButton
            href="/login"
            label="Get started"
            variant="primary"
            size="md"
            showArrow={true}
          />
        </div>
      </article>
    </DocLayout>
  );
}
