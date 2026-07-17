import { prisma } from "@/lib/prisma";
import { placeholderPosts } from "@/lib/placeholder-posts";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  publishedAt: string;
};

export type PostDetail = PostSummary & {
  content: string;
  /** Real database id — null for placeholder posts that don't exist in the DB yet. */
  id: string | null;
};

function toSummary(post: {
  slug: string;
  title: string;
  excerpt: string;
  coverImageUrl: string | null;
  tags: { name: string }[];
  publishedAt: Date | null;
}): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverImage: post.coverImageUrl ?? "/images/placeholder/project-placeholder-1.svg",
    tags: post.tags.map((t) => t.name),
    publishedAt: (post.publishedAt ?? new Date()).toISOString(),
  };
}

/** Returns `null` specifically when the database is unreachable (not yet configured). */
async function queryLatestPosts(limit: number) {
  try {
    return await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: { tags: true },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
  } catch {
    return null;
  }
}

async function queryPublishedPosts(tagSlug?: string) {
  try {
    return await prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        ...(tagSlug ? { tags: { some: { slug: tagSlug } } } : {}),
      },
      include: { tags: true },
      orderBy: { publishedAt: "desc" },
    });
  } catch {
    return null;
  }
}

async function queryPostBySlug(slug: string) {
  try {
    return await prisma.post.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: { tags: true },
    });
  } catch {
    return null;
  }
}

export async function getAllTags() {
  try {
    return await prisma.tag.findMany({ orderBy: { name: "asc" } });
  } catch {
    return [];
  }
}

/** Homepage preview — falls back to placeholder posts until the DB is connected. */
export async function getLatestPostSummaries(limit = 3): Promise<PostSummary[]> {
  const posts = await queryLatestPosts(limit);
  if (posts === null) return placeholderPosts.slice(0, limit);
  return posts.map(toSummary);
}

/** Blog index — falls back to placeholder posts until the DB is connected. */
export async function getPublishedPostSummaries(
  tagSlug?: string
): Promise<PostSummary[]> {
  const posts = await queryPublishedPosts(tagSlug);
  if (posts === null) return placeholderPosts;
  return posts.map(toSummary);
}

/** Post detail page — falls back to a matching placeholder post by slug. */
export async function getPostDetail(slug: string): Promise<PostDetail | null> {
  const post = await queryPostBySlug(slug);

  if (post === null) {
    const placeholder = placeholderPosts.find((p) => p.slug === slug);
    if (!placeholder) return null;
    return {
      ...placeholder,
      id: null,
      content:
        "<p>This is placeholder content. Once your database is connected, real post " +
        "content created from the admin dashboard will appear here.</p>",
    };
  }

  if (!post) return null;
  return { ...toSummary(post), id: post.id, content: post.content };
}
