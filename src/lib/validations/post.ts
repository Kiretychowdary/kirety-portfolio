import { z } from "zod";

export const postSchema = z.object({
  title: z.string().trim().min(3, "Title is too short").max(200),
  slug: z
    .string()
    .trim()
    .min(3, "Slug is too short")
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only"),
  excerpt: z.string().trim().min(10, "Excerpt is too short").max(400),
  content: z.string().trim().min(20, "Content is too short"),
  coverImageUrl: z.string().trim().url().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  tags: z.string().trim().optional().or(z.literal("")), // comma-separated tag names
});

export type PostInput = z.infer<typeof postSchema>;
