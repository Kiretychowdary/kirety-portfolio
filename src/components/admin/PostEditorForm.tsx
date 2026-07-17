"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapImage from "@tiptap/extension-image";
import TiptapLink from "@tiptap/extension-link";
import toast from "react-hot-toast";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  LinkIcon,
  ImageIcon,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export type PostEditorInitialData = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  status: "DRAFT" | "PUBLISHED";
  tags: string;
};

const emptyPost: PostEditorInitialData = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImageUrl: "",
  status: "DRAFT",
  tags: "",
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function Toolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  const buttons = [
    { icon: Bold, action: () => editor.chain().focus().toggleBold().run(), active: "bold" },
    { icon: Italic, action: () => editor.chain().focus().toggleItalic().run(), active: "italic" },
    {
      icon: List,
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: "bulletList",
    },
    {
      icon: ListOrdered,
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: "orderedList",
    },
    {
      icon: Quote,
      action: () => editor.chain().focus().toggleBlockquote().run(),
      active: "blockquote",
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-border bg-surface p-2">
      {buttons.map(({ icon: Icon, action, active }) => (
        <button
          key={active}
          type="button"
          onClick={action}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-background ${
            editor.isActive(active) ? "bg-background text-accent-violet" : ""
          }`}
        >
          <Icon size={15} />
        </button>
      ))}
      <button
        type="button"
        onClick={() => {
          const url = window.prompt("Link URL");
          if (url) editor.chain().focus().setLink({ href: url }).run();
        }}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-background"
      >
        <LinkIcon size={15} />
      </button>
      <button
        type="button"
        onClick={() => {
          const url = window.prompt("Image URL");
          if (url) editor.chain().focus().setImage({ src: url }).run();
        }}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-background"
      >
        <ImageIcon size={15} />
      </button>
    </div>
  );
}

export function PostEditorForm({
  initialData,
}: {
  initialData?: PostEditorInitialData;
}) {
  const router = useRouter();
  const data = initialData ?? emptyPost;
  const isEditing = Boolean(data.id);

  const [title, setTitle] = useState(data.title);
  const [slug, setSlug] = useState(data.slug);
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [excerpt, setExcerpt] = useState(data.excerpt);
  const [coverImageUrl, setCoverImageUrl] = useState(data.coverImageUrl);
  const [tags, setTags] = useState(data.tags);
  const status = data.status;
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      TiptapLink.configure({ openOnClick: false }),
      TiptapImage,
    ],
    content: data.content,
    editorProps: {
      attributes: {
        class:
          "prose prose-neutral dark:prose-invert max-w-none min-h-[300px] px-4 py-3 focus:outline-none",
      },
    },
  });

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  async function handleImageUpload(file: File) {
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload failed");
      setCoverImageUrl(json.url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  const handleSave = useCallback(
    async (nextStatus: "DRAFT" | "PUBLISHED") => {
      if (!editor) return;
      setSaving(true);

      const payload = {
        title,
        slug,
        excerpt,
        content: editor.getHTML(),
        coverImageUrl,
        status: nextStatus,
        tags,
      };

      try {
        const res = await fetch(isEditing ? `/api/posts/${data.id}` : "/api/posts", {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Failed to save post");

        toast.success(isEditing ? "Post updated" : "Post created");
        router.push("/admin/dashboard");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setSaving(false);
      }
    },
    [editor, title, slug, excerpt, coverImageUrl, tags, isEditing, data.id, router]
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Title</label>
          <input
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
            placeholder="Post title"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Slug</label>
          <input
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(slugify(e.target.value));
            }}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
            placeholder="post-slug"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium">Excerpt</label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows={2}
          className="resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
          placeholder="Short summary shown on the blog listing"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Tags (comma-separated)</label>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent-violet"
            placeholder="Next.js, Realtime"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Cover image</label>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload(file);
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? <Loader2 size={14} className="animate-spin" /> : <ImageIcon size={14} />}
              {uploading ? "Uploading..." : "Upload image"}
            </Button>
            {coverImageUrl && (
              <span className="truncate text-xs text-muted">Image set ✓</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium">Content</label>
        <div className="overflow-hidden rounded-xl border border-border bg-background">
          <Toolbar editor={editor} />
          <EditorContent editor={editor} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={saving}
          onClick={() => handleSave("DRAFT")}
        >
          Save as draft
        </Button>
        <Button type="button" disabled={saving} onClick={() => handleSave("PUBLISHED")}>
          {status === "PUBLISHED" && isEditing ? "Save & keep published" : "Publish"}
        </Button>
      </div>
    </div>
  );
}
