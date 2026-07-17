// Seeds a couple of sample tags + posts so /blog isn't empty on first run.
// These are clearly marked [SAMPLE POST] — delete or edit them from the admin
// dashboard once you've written your own content.

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const tagNames = ["Next.js", "Realtime", "Design"];

  const tags = await Promise.all(
    tagNames.map((name) =>
      prisma.tag.upsert({
        where: { slug: name.toLowerCase().replace(/\s+/g, "-") },
        update: {},
        create: { name, slug: name.toLowerCase().replace(/\s+/g, "-") },
      })
    )
  );

  const existing = await prisma.post.findUnique({
    where: { slug: "sample-post-one" },
  });

  if (!existing) {
    await prisma.post.create({
      data: {
        slug: "sample-post-one",
        title: "[SAMPLE POST] Welcome to the blog",
        excerpt:
          "This is a placeholder post seeded automatically. Edit or delete it from /admin/dashboard once you're logged in.",
        content:
          "<p>This is a placeholder post seeded automatically so the blog listing isn't empty. " +
          "Log in at <code>/admin/login</code> and head to the dashboard to edit or delete this, " +
          "and start publishing your own posts.</p>",
        status: "PUBLISHED",
        publishedAt: new Date(),
        coverImageUrl: "/images/placeholder/project-placeholder-1.svg",
        tagIds: tags.map((t) => t.id),
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
