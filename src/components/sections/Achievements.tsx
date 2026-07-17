import { Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site.config";

export function Achievements() {
  if (siteConfig.achievements.length === 0) return null;

  return (
    <section id="achievements" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Recognition" title="Achievements & awards" align="center" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {siteConfig.achievements.map((achievement, i) => (
            <Reveal key={achievement.id} delay={i * 0.08}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-surface p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-accent-orange">
                  <Trophy size={18} />
                </span>
                <div>
                  <h3 className="font-display text-base font-medium leading-snug">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{achievement.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
