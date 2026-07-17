import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { postSchema } from "@/lib/validations/post";
import { resolveTagIds } from "@/lib/tags";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    const post = await prisma.post.findUnique({ where: { id }, include: { tags: true } });
    if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ post });
  } catch (error) {
    console.error("Failed to load post", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

export async function PATCH(request: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }

  const { title, slug, excerpt, content, coverImageUrl, status, tags } = parsed.data;

  try {
    const conflicting = await prisma.post.findFirst({
      where: { slug, NOT: { id } },
    });
    if (conflicting) {
      return NextResponse.json({ error: "That slug is already in use" }, { status: 409 });
    }

    const existing = await prisma.post.findUnique({ where: { id } });
    const tagIds = await resolveTagIds(tags);

    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImageUrl: coverImageUrl || undefined,
        status,
        publishedAt:
          status === "PUBLISHED" ? existing?.publishedAt ?? new Date() : existing?.publishedAt,
        tagIds,
      },
    });

    return NextResponse.json({ post });
  } catch (error) {
    console.error("Failed to update post", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    await prisma.post.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete post", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
