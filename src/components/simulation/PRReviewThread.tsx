import { ChatBubble } from "@/components/ui/icons";

type ReviewComment = {
  author: string;
  role: string;
  text: string;
  file?: string;
  line?: number;
  suggestion?: string;
};

type PRReviewThreadProps = {
  comments: ReviewComment[];
  prTitle?: string;
};

const ACCENT_CLASSES = [
  "border-l-primary/60",
  "border-l-secondary/60",
  "border-l-amber-400/60",
  "border-l-emerald-500/60",
];

function FileReference({ file, line }: { file: string; line?: number }) {
  return (
    <div className="flex items-center gap-2">
      <code className="px-1.5 py-0.5 bg-[#141414] border border-[#222222] font-mono text-[10px] text-neutral-300">
        {file}
        {line != null && `:${line}`}
      </code>
    </div>
  );
}

function CodeSuggestion({ code }: { code: string }) {
  return (
    <div className="border border-[#222222] bg-black">
      <div className="px-3 py-1.5 border-b border-[#222222]">
        <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400">
          Suggested change
        </span>
      </div>
      <pre className="px-3 py-2 font-mono text-xs text-neutral-300 overflow-x-auto">{code}</pre>
    </div>
  );
}

function ReviewItem({ comment, index }: { comment: ReviewComment; index: number }) {
  const accent = ACCENT_CLASSES[index % ACCENT_CLASSES.length];

  return (
    <div className={`px-4 py-3.5 border-l-2 ${accent} space-y-2`}>
      {comment.file && <FileReference file={comment.file} line={comment.line} />}

      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-neutral-200">{comment.author}</span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
          {comment.role}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-neutral-300 font-sans">{comment.text}</p>

      {comment.suggestion && <CodeSuggestion code={comment.suggestion} />}
    </div>
  );
}

export function PRReviewThread({ comments, prTitle }: PRReviewThreadProps) {
  if (comments.length === 0) return null;

  return (
    <section className="border border-[#1e1e1e] bg-[#0c0c0c]">
      <div className="border-b border-[#1e1e1e] px-4 py-2.5 flex items-center gap-2.5">
        <ChatBubble className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
          {prTitle ? `Review: ${prTitle}` : "Code review"}
        </h3>
      </div>

      <div className="divide-y divide-[#181818]">
        {comments.map((comment, i) => (
          <ReviewItem key={i} comment={comment} index={i} />
        ))}
      </div>
    </section>
  );
}
