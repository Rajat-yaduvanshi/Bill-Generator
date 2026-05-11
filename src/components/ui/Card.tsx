"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils/cn";

type CardProps = HTMLMotionProps<"div"> & {
  hoverLift?: boolean;
};

export function Card({ className, hoverLift = true, ...props }: CardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -2, transition: { duration: 0.12 } } : undefined}
      className={cn(
        "rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md",
        className,
      )}
      {...props}
    />
  );
}
