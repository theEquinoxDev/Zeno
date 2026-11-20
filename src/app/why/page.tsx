import type { Metadata } from "next";
import { DocLayout, DocSection } from "@/components/layout/DocLayout";

export const metadata: Metadata = {
  title: "Why Zeno Exists",
  description:
    "Why Zeno helps developers practice navigating unfamiliar codebases before professional work expects it.",
  alternates: {
    canonical: "/why",
  },
};

export default function WhyPage() {
  return (
    <DocLayout
      eyebrow="Origin // 01 · Thesis"
      title={
        <>
          Why this <span className="text-primary">exists</span>.
        </>
      }
      subtitle="Most developers learn to build from scratch, but not how to navigate what already exists."
      maxWidth="3xl"
    >
      <DocSection index="01 // Summary" title="TL;DR">
        <p>
          Most developers spend a lot of time learning how to build projects
          from scratch, but far less time learning how to navigate unfamiliar
          systems, existing codebases, and real debugging workflows. This
          platform is being built to help bridge that gap through realistic
          repository simulations and structured review experiences.
        </p>
      </DocSection>

      <DocSection index="02 // The Classroom" title="Controlled environments">
        <p>
          Modern development education is heavily centered around controlled
          environments. Tutorials provide guided structure. Personal projects
          are built around decisions made by the developer. Practice problems
          are intentionally isolated and optimized for clarity. All of these are
          valuable learning methods, but they also create environments where
          context is predictable and systems are relatively easy to reason
          about.
        </p>
      </DocSection>

      <DocSection index="03 // The Workplace" title="Real systems">
        <p>
          Real-world systems are different. Large codebases evolve over time.
          Logic is distributed across multiple layers. Patterns vary between
          teams and contributors. Context is rarely obvious immediately.
          Understanding how a system behaves often requires reading existing
          code carefully before making changes confidently.
        </p>
      </DocSection>

      <DocSection index="04 // The Transition" title="The gap">
        <p>
          For many developers, the difficulty is not syntax or framework
          knowledge. The difficulty is exposure to unfamiliar systems. There is
          a significant difference between building a project from scratch and
          understanding a project that already exists. Most learning
          environments emphasize the first. Professional engineering work
          depends heavily on the second.
        </p>
      </DocSection>

      <DocSection index="05 // Pre-requisites" title="Open source context">
        <p>
          Open source contribution remains one of the best ways to gain that
          exposure. Working with real systems, real collaborators, and real
          review processes teaches lessons that simplified learning environments
          cannot fully replicate. However, many developers struggle to
          confidently enter those environments initially.
        </p>
      </DocSection>

      <DocSection index="06 // The Mission" title="What this platform does">
        <p>
          The gap between tutorials and large real-world repositories can feel
          larger than expected, especially for people who have not spent much
          time reading unfamiliar code. This platform is being designed around
          that transition. The goal is to create realistic repository-based
          experiences where developers can practice navigating unfamiliar
          structures, tracing issues, understanding existing logic, making
          targeted fixes, and receiving structured feedback on their approach.
        </p>
      </DocSection>

      <DocSection index="07 // Philosophy" title="The focus">
        <p>
          The focus is not competitive problem solving or memorizing patterns.
          The focus is developing comfort inside realistic engineering
          environments. Over time, repeated exposure changes how developers
          approach unfamiliar systems. Reading existing code becomes more
          natural. Debugging becomes more methodical. Ambiguity becomes easier
          to manage.
        </p>
      </DocSection>

      <DocSection index="08 // Conclusion" title="Core idea">
        <p>
          The platform is still actively being developed and will continue
          evolving over time, but the core idea remains consistent: developers
          often need more exposure to realistic systems before they need more
          isolated practice.
        </p>
      </DocSection>
    </DocLayout>
  );
}
