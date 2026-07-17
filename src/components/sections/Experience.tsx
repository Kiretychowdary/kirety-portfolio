"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site.config";

export function Experience() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 45%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Journey" title="Experience & education" align="center" />

        <div className="mx-auto mt-16 max-w-2xl">
          <ol ref={containerRef} className="relative ps-10">
            {/* Base line */}
            <div className="absolute left-[15px] top-1 bottom-1 w-px bg-border" />
            {/* Animated gradient line that draws in as you scroll */}
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute left-[15px] top-1 bottom-1 w-px origin-top bg-gradient-to-b from-accent-violet via-accent-pink to-accent-orange"
            />

            {siteConfig.experience.map((item, i) => {
              const isCurrent = /present/i.test(item.period);
              return (
                <Reveal key={item.id} delay={i * 0.1} className="relative mb-12 last:mb-0">
                  <span
                    className={`absolute -start-10 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br shadow-[0_4px_16px_-4px_rgba(167,139,250,0.6)] ${
                      item.type === "work"
                        ? "from-accent-violet to-accent-pink"
                        : "from-accent-sky to-accent-mint"
                    }`}
                  >
                    {item.type === "work" ? (
                      <Briefcase size={14} className="text-[#2b2440]" />
                    ) : (
                      <GraduationCap size={14} className="text-[#2b2440]" />
                    )}
                  </span>

                  <div className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted">
                        {item.period}
                      </p>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-mint">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-mint opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-mint" />
                          </span>
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-medium">{item.role}</h3>
                    <p className="text-sm text-muted">{item.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
