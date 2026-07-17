"use client";

import { useEffect, useState, useCallback } from "react";
import { MessageCircle } from "lucide-react";
import { getPusherClient, CHANNELS } from "@/lib/pusher/client";
import type { CommentItem } from "@/lib/comments";
import { CommentList } from "@/components/blog/CommentList";
import { CommentForm } from "@/components/blog/CommentForm";

export function CommentSection({
  postId,
  initialComments = [],
}: {
  postId: string | null;
  initialComments?: CommentItem[];
}) {
  const [comments, setComments] = useState<CommentItem[]>(initialComments);

  const addComment = useCallback((comment: CommentItem) => {
    setComments((prev) =>
      prev.some((c) => c.id === comment.id) ? prev : [...prev, comment]
    );
  }, []);

  useEffect(() => {
    if (!postId) return;
    const client = getPusherClient();
    if (!client) return;

    const channel = client.subscribe(CHANNELS.comments(postId));
    channel.bind("new-comment", addComment);

    return () => {
      channel.unbind("new-comment", addComment);
      client.unsubscribe(CHANNELS.comments(postId));
    };
  }, [postId, addComment]);

  return (
    <section className="mt-16 border-t border-border pt-10">
      <h2 className="flex items-center gap-2 font-display text-2xl font-medium">
        <MessageCircle size={20} />
        Comments ({comments.length})
      </h2>

      <div className="mt-6">
        <CommentList comments={comments} />
      </div>

      {postId ? (
        <CommentForm postId={postId} onPosted={addComment} />
      ) : (
        <p className="mt-8 rounded-xl border border-border bg-surface p-4 text-sm text-muted">
          Comments will be available once the site&apos;s database is connected.
        </p>
      )}
    </section>
  );
}
