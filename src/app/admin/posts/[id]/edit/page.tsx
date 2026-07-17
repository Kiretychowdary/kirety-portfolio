import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PostEditorForm } from "@/components/admin/PostEditorForm";
import { prisma } from "@/lib/prisma";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = await prisma.post
    .findUnique({ where: { id }, include: { tags: true } })
    .catch(() => null);

  if (!post) notFound();

  return (
    <Container className="py-12">
      <Link
        href="/admin/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} /> Back to dashboard
      </Link>
      <h1 className="mt-4 font-display text-2xl font-medium">Edit post</h1>

      <div className="mt-6">
        <PostEditorForm
          initialData={{
            id: post.id,
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            coverImageUrl: post.coverImageUrl ?? "",
            status: post.status,
            tags: post.tags.map((t) => t.name).join(", "),
          }}
        />
      </div>
    </Container>
  );
}
