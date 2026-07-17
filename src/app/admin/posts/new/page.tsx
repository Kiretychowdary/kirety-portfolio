import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PostEditorForm } from "@/components/admin/PostEditorForm";

export default function NewPostPage() {
  return (
    <Container className="py-12">
      <Link
        href="/admin/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} /> Back to dashboard
      </Link>
      <h1 className="mt-4 font-display text-2xl font-medium">New post</h1>

      <div className="mt-6">
        <PostEditorForm />
      </div>
    </Container>
  );
}
