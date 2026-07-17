import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig, type Skill } from "@/content/site.config";

const categories: Skill["category"][] = [
  "Frontend",
  "Backend",
  "Database",
  "AI & LLM",
  "DevOps/Tools",
  "CS Fundamentals",
];

export function Skills() {
  const grouped = categories
    .map((category) => ({
      category,
      items: siteConfig.skills.filter((s) => s.category === category),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Tools & technologies I work with"
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {grouped.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-medium">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full bg-background px-3 py-1.5 text-sm text-muted transition-colors hover:bg-gradient-to-r hover:from-accent-violet hover:via-accent-pink hover:to-accent-orange hover:text-[#2b2440]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {siteConfig.certifications.length > 0 && (
          <Reveal delay={grouped.length * 0.06} className="mt-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-medium">Certifications</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-full bg-background px-3 py-1.5 text-sm text-muted transition-colors hover:bg-gradient-to-r hover:from-accent-violet hover:via-accent-pink hover:to-accent-orange hover:text-[#2b2440]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
