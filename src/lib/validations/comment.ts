import { z } from "zod";

export const commentSchema = z.object({
  postId: z.string().min(1),
  authorName: z.string().trim().min(2, "Please enter your name").max(80),
  authorEmail: z.string().trim().email().optional().or(z.literal("")),
  body: z.string().trim().min(2, "Comment is too short").max(2000),
});

export type CommentInput = z.infer<typeof commentSchema>;
