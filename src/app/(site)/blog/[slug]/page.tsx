import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { getPostDetail } from "@/lib/posts";
import { getCommentsForPost } from "@/lib/comments";
import { CommentSection } from "@/components/blog/CommentSection";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostDetail(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostDetail(slug);

  if (!post) notFound();

  const comments = post.id ? await getCommentsForPost(post.id) : [];

  return (
    <article className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 text-sm text-muted">
          {new Date(post.publishedAt).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 768px, 100vw"
            priority
          />
        </div>

        <div
          className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-display prose-a:text-accent-violet"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <CommentSection postId={post.id} initialComments={comments} />
      </Container>
    </article>
  );
}
