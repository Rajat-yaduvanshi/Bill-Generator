"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/data/company";
import { heroSlides } from "@/lib/data/hero-slides";
import { HeroImageSlider } from "@/sections/home/HeroImageSlider";

export function HeroHome() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted/60 to-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <Container className="py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16">
          <div className="max-w-3xl lg:max-w-none">
            <motion.p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Industrial chillers
            </motion.p>
            <motion.h1
              className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, delay: 0.02, ease: [0.22, 1, 0.36, 1] }}
            >
              Precision cooling for plants that cannot afford downtime.
            </motion.h1>
            <motion.p
              className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:max-w-xl"
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {siteConfig.name} designs, installs, and sustains chiller systems for process, HVAC, and critical
              industrial loads — with disciplined commissioning and lifecycle support.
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
                Talk to engineering
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div
            className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none"
            initial={{ opacity: 0.96, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroImageSlider slides={heroSlides} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
