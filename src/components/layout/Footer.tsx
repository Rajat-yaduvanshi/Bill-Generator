"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/data/company";
import { staggerContainer, fadeIn } from "@/animations/variants";
import { footerNavLinks } from "@/lib/constants/navigation";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/40">
      <Container className="py-14">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-10 md:grid-cols-[1.2fr_1fr]"
        >
          <motion.div variants={fadeIn}>
            <p className="text-lg font-semibold tracking-tight text-primary">{siteConfig.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{siteConfig.tagline}</p>
            <div className="mt-6 space-y-1 text-sm text-muted-foreground">
              <p>{siteConfig.address}</p>
              <p>
                <a className="hover:text-foreground" href={`tel:${siteConfig.phone.replace(/[\s-]/g, "")}`}>
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a className="hover:text-foreground" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="md:justify-self-end">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore</p>
            <ul className="mt-4 space-y-2">
              {footerNavLinks.map((link) => (
                <motion.li key={link.href} variants={fadeIn}>
                  <Link
                    prefetch
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.p
          className="mt-12 text-center text-xs text-muted-foreground"
          initial={{ opacity: 1 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.15 }}
        >
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </motion.p>
      </Container>
    </footer>
  );
}
