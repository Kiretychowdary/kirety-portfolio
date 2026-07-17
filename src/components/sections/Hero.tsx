"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AvailabilityBadge } from "@/components/sections/AvailabilityBadge";
import { RotatingText } from "@/components/ui/RotatingText";
import { siteConfig } from "@/content/site.config";

const HeroScene = dynamic(() => import("@/components/sections/HeroScene"), {
  ssr: false,
});

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-28 sm:pt-28 sm:pb-36">
      <HeroBackground />
      <HeroScene />

      <Container className="relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AvailabilityBadge />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight sm:text-6xl"
        >
          Hi, I&apos;m {siteConfig.name} —{" "}
          <RotatingText words={siteConfig.roles} className="gradient-text" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#projects">
            View my work
            <ArrowDown size={16} />
          </Button>
          <Button href={siteConfig.resumeUrl} variant="outline" target="_blank" rel="noopener noreferrer">
            <Download size={16} />
            Resume
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-accent-violet/40 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -24, 0], y: [0, 24, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-0 h-96 w-96 rounded-full bg-accent-pink/40 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, 16, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-orange/30 blur-3xl"
      />
    </div>
  );
}
