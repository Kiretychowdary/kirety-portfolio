import type { CommentItem } from "@/lib/comments";

export function CommentList({ comments }: { comments: CommentItem[] }) {
  if (comments.length === 0) {
    return <p className="text-sm text-muted">Be the first to comment.</p>;
  }

  return (
    <ul className="flex flex-col gap-5">
      {comments.map((comment) => (
        <li key={comment.id} className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{comment.authorName}</span>
            <span className="text-xs text-muted">
              {new Date(comment.createdAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">{comment.body}</p>
        </li>
      ))}
    </ul>
  );
}
