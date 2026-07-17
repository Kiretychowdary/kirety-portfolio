import { prisma } from "@/lib/prisma";

export type CommentItem = {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
};

export async function getCommentsForPost(postId: string): Promise<CommentItem[]> {
  try {
    const comments = await prisma.comment.findMany({
      where: { postId, approved: true },
      orderBy: { createdAt: "asc" },
    });
    return comments.map((c) => ({
      id: c.id,
      authorName: c.authorName,
      body: c.body,
      createdAt: c.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}
