type Comment = {
  author: string;
  role: string;
  text: string;
};

type TeammateCommentsProps = {
  comments: Comment[];
};

const AVATAR_COLORS = [
  "bg-primary/25 text-primary-300",
  "bg-secondary/25 text-rose-300",
  "bg-amber-400/25 text-amber-300",
  "bg-emerald-500/25 text-emerald-300",
  "bg-indigo-500/25 text-indigo-300",
];

function CommentItem({ comment, index }: { comment: Comment; index: number }) {
  const colorClass = AVATAR_COLORS[index % AVATAR_COLORS.length];
  const initial = comment.author[0]?.toUpperCase() ?? "?";

  return (
    <div className="px-4 py-3.5 flex gap-3">
      <div className={`shrink-0 h-7 w-7 flex items-center justify-center font-mono text-[11px] font-semibold border border-white/10 ${colorClass}`}>
        {initial}
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-neutral-200 truncate">{comment.author}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
            {comment.role}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-neutral-300 font-sans">{comment.text}</p>
      </div>
    </div>
  );
}

export function TeammateComments({ comments }: TeammateCommentsProps) {
  if (comments.length === 0) return null;

  return (
    <section className="border border-[#1e1e1e] bg-[#0c0c0c]">
      <div className="border-b border-[#1e1e1e] px-4 py-2.5">
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
          Team thread
        </h3>
      </div>
      <div className="divide-y divide-[#181818]">
        {comments.map((comment, i) => (
          <CommentItem key={i} comment={comment} index={i} />
        ))}
      </div>
    </section>
  );
}
