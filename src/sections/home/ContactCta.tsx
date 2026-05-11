"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function ContactCta() {
  const reduce = useReducedMotion();

  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-muted/80 to-background px-8 py-12 shadow-sm sm:px-12 sm:py-14"
          initial={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reduce ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Get started</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Tell us your volumes and dispatch windows — we will map chilling capacity and supply options.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Share expected bulk offtake, collection or processing schedule, and route constraints. We will respond with
              a practical path for chilling, storage, and wholesale coordination.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="primary">
                Contact us
              </ButtonLink>
              <ButtonLink href="/products" variant="secondary">
                Browse products
              </ButtonLink>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
