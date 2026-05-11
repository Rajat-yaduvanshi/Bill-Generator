"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/data/company";
import { heroSlides } from "@/lib/data/hero-slides";
import { HeroImageSlider } from "@/sections/home/HeroImageSlider";

export function HeroHome() {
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
        <div className="max-w-3xl">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Dairy chilling & wholesale
          </motion.p>
          <motion.h1
            className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground drop-shadow-sm sm:text-5xl lg:text-6xl"
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: 0.02, ease: [0.22, 1, 0.36, 1] }}
          >
            Cold chain you can count on — from milk processing to wholesale dispatch.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {siteConfig.name} runs chilling and processing support for milk, then supplies bulk volumes to wholesale
            buyers — with hygienic handling, stable temperatures, and dependable logistics.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <ButtonLink href="/products" variant="primary">
              View products
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Wholesale inquiry
            </ButtonLink>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
