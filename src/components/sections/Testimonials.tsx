import Image from "next/image";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site.config";

export function Testimonials() {
  if (siteConfig.testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Kind words" title="Testimonials" align="center" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {siteConfig.testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <figure className="h-full rounded-2xl border border-border bg-surface p-8">
                <Quote className="text-accent-violet" size={24} />
                <blockquote className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full bg-background">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
