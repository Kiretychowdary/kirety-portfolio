import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { getPublishedPostSummaries, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on web development, design, and the technologies behind this site.",
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const [posts, tags] = await Promise.all([
    getPublishedPostSummaries(tag),
    getAllTags(),
  ]);

  return (
    <div className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Writing"
          title="Blog"
          description="Notes on things I build, break, and learn along the way."
        />

        {tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/blog">
              <Badge className={!tag ? "border-accent-violet" : undefined}>
                All
              </Badge>
            </Link>
            {tags.map((t) => (
              <Link key={t.id} href={`/blog?tag=${t.slug}`}>
                <Badge className={tag === t.slug ? "border-accent-violet" : undefined}>
                  {t.name}
                </Badge>
              </Link>
            ))}
          </div>
        )}

        {posts.length === 0 ? (
          <p className="mt-14 text-muted">No posts yet — check back soon.</p>
        ) : (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                  <h2 className="font-display text-lg font-medium leading-snug">
                    {post.title}
                  </h2>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
