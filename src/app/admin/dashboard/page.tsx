import Link from "next/link";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { PostTable, type AdminPost } from "@/components/admin/PostTable";
import { prisma } from "@/lib/prisma";

async function getAdminPosts(): Promise<{ posts: AdminPost[]; dbError: boolean }> {
  try {
    const posts = await prisma.post.findMany({
      include: { tags: true },
      orderBy: { createdAt: "desc" },
    });
    return {
      posts: posts.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        status: p.status,
        updatedAt: p.updatedAt.toISOString(),
        tags: p.tags,
      })),
      dbError: false,
    };
  } catch {
    return { posts: [], dbError: true };
  }
}

export default async function AdminDashboardPage() {
  const { posts, dbError } = await getAdminPosts();

  return (
    <Container className="py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-medium">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Manage your blog posts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button href="/admin/posts/new" size="sm">
            <Plus size={14} />
            New post
          </Button>
          <LogoutButton />
        </div>
      </div>

      {dbError ? (
        <p className="mt-8 rounded-xl border border-border bg-surface p-6 text-sm text-muted">
          Couldn&apos;t reach the database. Check <code>DATABASE_URL</code> in{" "}
          <code>.env.local</code> once your MongoDB Atlas project is ready.
        </p>
      ) : (
        <PostTable posts={posts} />
      )}

      <div className="mt-10">
        <Link href="/blog" className="text-sm text-accent-violet hover:underline">
          View public blog →
        </Link>
      </div>
    </Container>
  );
}
