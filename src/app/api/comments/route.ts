import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { commentSchema } from "@/lib/validations/comment";
import { getPusherServer } from "@/lib/pusher/server";
import { CHANNELS } from "@/lib/pusher/client";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = commentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  const { postId, authorName, authorEmail, body: commentBody } = parsed.data;

  try {
    const comment = await prisma.comment.create({
      data: {
        postId,
        authorName,
        authorEmail: authorEmail || undefined,
        body: commentBody,
      },
    });

    const pusher = getPusherServer();
    if (pusher) {
      await pusher.trigger(CHANNELS.comments(postId), "new-comment", {
        id: comment.id,
        authorName: comment.authorName,
        body: comment.body,
        createdAt: comment.createdAt.toISOString(),
      });
    }

    return NextResponse.json({ success: true, comment });
  } catch (error) {
    console.error("Failed to create comment", error);
    return NextResponse.json(
      { error: "Could not post comment. Is the database connected?" },
      { status: 500 }
    );
  }
}
