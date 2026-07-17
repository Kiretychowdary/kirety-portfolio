// Temporary placeholder blog data used until Phase 3 wires up Prisma + Supabase.
// Once the database is seeded (prisma/seed.ts), replace usages of this file with
// real Prisma queries and delete it.

export type PlaceholderPost = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  publishedAt: string;
};

export const placeholderPosts: PlaceholderPost[] = [
  {
    slug: "sample-post-one",
    title: "[SAMPLE POST] Building a real-time comment system with Supabase",
    excerpt:
      "A walkthrough of wiring Postgres Changes into a Next.js blog for live, no-refresh comments.",
    coverImage: "/images/placeholder/project-placeholder-1.svg",
    tags: ["Supabase", "Realtime"],
    publishedAt: "2026-06-01",
  },
  {
    slug: "sample-post-two",
    title: "[SAMPLE POST] Notes on shipping a Next.js 16 project",
    excerpt:
      "What changed migrating to the Proxy convention, async params, and Turbopack-by-default.",
    coverImage: "/images/placeholder/project-placeholder-2.svg",
    tags: ["Next.js", "TypeScript"],
    publishedAt: "2026-05-18",
  },
  {
    slug: "sample-post-three",
    title: "[SAMPLE POST] Designing a pastel, creative developer portfolio",
    excerpt:
      "Color theory, motion, and type pairing choices behind this site's look and feel.",
    coverImage: "/images/placeholder/project-placeholder-3.svg",
    tags: ["Design", "Framer Motion"],
    publishedAt: "2026-04-30",
  },
];
