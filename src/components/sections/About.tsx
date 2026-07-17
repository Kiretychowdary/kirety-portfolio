import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site.config";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 md:grid-cols-[280px_1fr] md:items-start">
          <Reveal className="md:mt-12">
            <div className="gradient-border relative mx-auto aspect-square w-56 overflow-hidden rounded-3xl bg-surface md:mx-0 md:w-full">
              <Image
                src={siteConfig.about.avatar}
                alt={siteConfig.name}
                fill
                className="object-cover"
                sizes="280px"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="About" title={siteConfig.about.heading} />
            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">
              📍 {siteConfig.location}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
