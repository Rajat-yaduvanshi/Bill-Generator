"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/data/company";
import { heroSlides } from "@/lib/data/hero-slides";
import { HeroImageSlider } from "@/sections/home/HeroImageSlider";

const heroEase = [0.22, 1, 0.36, 1] as const;

const heroItem = {
  full: { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } },
  reduce: { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } },
};

export function HeroHome() {
  const reduce = useReducedMotion();
  const item = reduce ? heroItem.reduce : heroItem.full;

  return (
    <section className="relative isolate min-h-[min(88vh,56rem)] overflow-hidden border-b border-border">
      <div className="absolute inset-0 z-0">
        <HeroImageSlider slides={heroSlides} layout="background" />
      </div>
      {/* Readability scrim — text sits in the upper area */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-background/92 via-background/55 to-background/80 sm:via-background/45"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: reduce ? 0 : 0.04 } },
          }}
        >
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
            variants={item}
            transition={{ duration: 0.28, ease: heroEase }}
          >
            Daily chilling · pressurised milk · wholesale
          </motion.p>
          <motion.h1
            className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground drop-shadow-sm sm:text-5xl lg:text-6xl"
            variants={item}
            transition={{ duration: 0.34, ease: heroEase }}
          >
            Daily chilling and pressurised milk processing — straight through to wholesale dispatch.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            variants={item}
            transition={{ duration: 0.3, ease: heroEase }}
          >
            {siteConfig.name} supports milk every day: chilling, pressurised milk steps on our equipment, and bulk
            volumes for wholesale buyers — with hygienic handling, stable temperatures, and dependable logistics.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            variants={item}
            transition={{ duration: 0.28, ease: heroEase }}
          >
            <ButtonLink href="/products" variant="primary">
              View products
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Wholesale inquiry
            </ButtonLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
