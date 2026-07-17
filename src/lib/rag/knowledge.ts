import { siteConfig } from "@/content/site.config";

export type KnowledgeChunk = {
  id: string;
  heading: string;
  text: string;
};

// Splits the portfolio's own content (already the single source of truth in
// site.config.ts) into small, independently-retrievable chunks. Kept in sync
// automatically — there's no separate copy of "facts about Kirety" to maintain.
export function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  chunks.push({
    id: "identity",
    heading: "Who this is",
    text: `${siteConfig.name} is a ${siteConfig.title} based in ${siteConfig.location}. ${siteConfig.tagline} Contact email: ${siteConfig.email}. ${siteConfig.availabilityNote}.`,
  });

  chunks.push({
    id: "about",
    heading: "About",
    text: siteConfig.about.paragraphs.join(" "),
  });

  const skillsByCategory = new Map<string, string[]>();
  for (const skill of siteConfig.skills) {
    const list = skillsByCategory.get(skill.category) ?? [];
    list.push(skill.name);
    skillsByCategory.set(skill.category, list);
  }
  chunks.push({
    id: "skills",
    heading: "Skills",
    text: Array.from(skillsByCategory.entries())
      .map(([category, names]) => `${category}: ${names.join(", ")}`)
      .join(". "),
  });

  if (siteConfig.certifications.length > 0) {
    chunks.push({
      id: "certifications",
      heading: "Certifications",
      text: `Certifications: ${siteConfig.certifications.join(", ")}.`,
    });
  }

  for (const item of siteConfig.experience) {
    chunks.push({
      id: `experience-${item.id}`,
      heading: item.type === "work" ? "Work experience" : "Education",
      text: `${item.role} at ${item.org} (${item.period}). ${item.description}`,
    });
  }

  for (const project of siteConfig.projects) {
    chunks.push({
      id: `project-${project.id}`,
      heading: `Project: ${project.title}`,
      text: `${project.title} — built with ${project.tech.join(", ")}. ${project.description}`,
    });
  }

  for (const achievement of siteConfig.achievements) {
    chunks.push({
      id: `achievement-${achievement.id}`,
      heading: "Achievement",
      text: `${achievement.title} — ${achievement.description}`,
    });
  }

  return chunks;
}
