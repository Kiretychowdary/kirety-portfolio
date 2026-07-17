import { siteConfig } from "@/content/site.config";

export function AvailabilityBadge() {
  if (!siteConfig.availableForFreelance) return null;

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-foreground">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-mint opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-mint" />
      </span>
      {siteConfig.availabilityNote}
    </span>
  );
}
