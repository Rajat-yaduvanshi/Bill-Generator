"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { HeroSlide } from "@/lib/data/hero-slides";

const AUTO_MS = 4500;

type HeroImageSliderProps = {
  slides: readonly HeroSlide[];
};

export function HeroImageSlider({ slides }: HeroImageSliderProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const go = useCallback((i: number) => {
    setIndex(((i % slides.length) + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (reduceMotion || slides.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTO_MS);
    return () => clearInterval(id);
  }, [reduceMotion, slides.length]);

  const trackPct = slides.length * 100;
  const shiftPct = -(index / slides.length) * 100;

  return (
    <div className="relative w-full">
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-lg ring-1 ring-black/5"
        aria-roledescription="carousel"
        aria-label="Facility and equipment photos"
      >
        <motion.div
          className="flex h-full"
          style={{ width: `${trackPct}%` }}
          animate={{ x: `${shiftPct}%` }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.32, 0.72, 0, 1] }
          }
        >
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className="relative h-full shrink-0"
              style={{ width: `${100 / slides.length}%` }}
              aria-hidden={i !== index}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42rem"
                priority={i === 0}
              />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="Choose slide">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Photo ${i + 1} of ${slides.length}`}
            onClick={() => go(i)}
            className={cn(
              "h-2 rounded-full transition-[width,background-color] duration-300",
              i === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/35 hover:bg-muted-foreground/55",
            )}
          />
        ))}
      </div>
    </div>
  );
}
