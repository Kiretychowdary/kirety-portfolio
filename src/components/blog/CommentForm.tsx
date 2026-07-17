"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { commentSchema, type CommentInput } from "@/lib/validations/comment";
import type { CommentItem } from "@/lib/comments";

export function CommentForm({
  postId,
  onPosted,
}: {
  postId: string;
  onPosted: (comment: CommentItem) => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentInput>({
    resolver: zodResolver(commentSchema),
    defaultValues: { postId },
  });

  async function onSubmit(data: CommentInput) {
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to post comment");

      onPosted({
        id: json.comment.id,
        authorName: json.comment.authorName,
        body: json.comment.body,
        createdAt: json.comment.createdAt,
      });
      reset({ postId, authorName: "", authorEmail: "", body: "" });
      toast.success("Comment posted!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-4">
      <input type="hidden" {...register("postId")} value={postId} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="authorName" className="text-sm font-medium">
            Name
          </label>
          <input
            id="authorName"
            {...register("authorName")}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
            placeholder="Your name"
          />
          {errors.authorName && (
            <p className="text-xs text-red-500">{errors.authorName.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="authorEmail" className="text-sm font-medium">
            Email <span className="text-muted">(optional, not shown)</span>
          </label>
          <input
            id="authorEmail"
            type="email"
            {...register("authorEmail")}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="body" className="text-sm font-medium">
          Comment
        </label>
        <textarea
          id="body"
          rows={3}
          {...register("body")}
          className="resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
          placeholder="Share your thoughts..."
        />
        {errors.body && <p className="text-xs text-red-500">{errors.body.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} size="sm" className="self-start">
        {isSubmitting ? "Posting..." : "Post comment"}
        <Send size={14} />
      </Button>
    </form>
  );
}
