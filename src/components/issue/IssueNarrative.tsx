"use client";

type Props = {
  breakageStory: string;
  surfaceBug: string;
};

function TextBlock({ text }: { text: string }) {
  const paragraphs = text
    .split(/\r?\n\s*\r?\n/)
    .map((para) => para.replace(/\r?\n/g, " ").trim())
    .filter(Boolean);

  return (
    <div className="space-y-2">
      {paragraphs.map((para, i) => (
        <p key={i} className="text-xs text-neutral-200 leading-relaxed font-sans">
          {para}
        </p>
      ))}
    </div>
  );
}

export function IssueNarrative({ breakageStory, surfaceBug }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-2">
          The story
        </p>
        <TextBlock text={breakageStory} />
      </div>
      <div className="border-t border-[#181818]" />
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-2">
          What broke
        </p>
        <TextBlock text={surfaceBug} />
      </div>
    </div>
  );
}
