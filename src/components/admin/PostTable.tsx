"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export type AdminPost = {
  id: string;
  title: string;
  slug: string;
  status: "DRAFT" | "PUBLISHED";
  updatedAt: string;
  tags: { name: string }[];
};

export function PostTable({ posts }: { posts: AdminPost[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeletingId(id);
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    setDeletingId(null);

    if (!res.ok) {
      toast.error("Failed to delete post");
      return;
    }

    toast.success("Post deleted");
    router.refresh();
  }

  if (posts.length === 0) {
    return (
      <p className="mt-8 rounded-xl border border-border bg-surface p-6 text-sm text-muted">
        No posts yet. Create your first one above.
      </p>
    );
  }

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Tags</th>
            <th className="px-4 py-3">Updated</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="border-t border-border">
              <td className="px-4 py-3 font-medium">{post.title}</td>
              <td className="px-4 py-3">
                <Badge
                  className={
                    post.status === "PUBLISHED" ? "border-accent-mint" : undefined
                  }
                >
                  {post.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-muted">
                {post.tags.map((t) => t.name).join(", ") || "—"}
              </td>
              <td className="px-4 py-3 text-muted">
                {new Date(post.updatedAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border hover:border-accent-violet"
                    aria-label="Edit"
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id, post.title)}
                    disabled={deletingId === post.id}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border hover:border-red-400 hover:text-red-500 disabled:opacity-50"
                    aria-label="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
