import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { postSchema } from "@/lib/validations/post";
import { resolveTagIds } from "@/lib/tags";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const posts = await prisma.post.findMany({
      include: { tags: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Failed to list posts", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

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
    const existing = await prisma.post.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "That slug is already in use" }, { status: 409 });
    }

    const tagIds = await resolveTagIds(tags);

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImageUrl: coverImageUrl || undefined,
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : undefined,
        tagIds,
      },
    });

    return NextResponse.json({ post });
  } catch (error) {
    console.error("Failed to create post", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
