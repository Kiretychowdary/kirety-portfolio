import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "@/components/ui/icons";
import { VisitorCounter } from "@/components/ui/VisitorCounter";
import { siteConfig } from "@/content/site.config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col items-center gap-4 py-10 sm:flex-row sm:justify-between">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <p className="text-sm text-muted">
            © {year} {siteConfig.name}. Built with Next.js.
          </p>
          <VisitorCounter />
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface transition-transform hover:-translate-y-0.5"
          >
            <GithubIcon size={16} />
          </Link>
          <Link
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface transition-transform hover:-translate-y-0.5"
          >
            <LinkedinIcon size={16} />
          </Link>
          <Link
            href={siteConfig.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface transition-transform hover:-translate-y-0.5"
          >
            <LeetCodeIcon size={16} />
          </Link>
          <Link
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface transition-transform hover:-translate-y-0.5"
          >
            <Mail size={16} />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
