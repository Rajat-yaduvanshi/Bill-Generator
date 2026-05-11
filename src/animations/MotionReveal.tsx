"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const presets = {
  fadeUp: {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
  },
  fadeScale: {
    initial: { opacity: 0, y: 18, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
  },
  slideRight: {
    initial: { opacity: 0, x: -28 },
    animate: { opacity: 1, x: 0 },
  },
  slideLeft: {
    initial: { opacity: 0, x: 28 },
    animate: { opacity: 1, x: 0 },
  },
} as const;

export type MotionRevealVariant = keyof typeof presets;

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  /** Extra delay after scroll trigger (seconds). */
  delay?: number;
  variant?: MotionRevealVariant;
  /** Intersection threshold — fraction of element visible. */
  amount?: number;
};

/**
 * Scroll-triggered reveal for cards and blocks. Respects `prefers-reduced-motion`.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  variant = "fadeScale",
  amount = 0.12,
}: MotionRevealProps) {
  const reduce = useReducedMotion();
  const { initial, animate } = presets[variant];

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount }}
      transition={{ duration: variant === "fadeScale" ? 0.34 : 0.3, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
