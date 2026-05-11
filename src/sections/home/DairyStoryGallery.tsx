import Image from "next/image";
import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dairyStoryTiles } from "@/lib/data/dairy-story-gallery";

type DairyStoryGalleryProps = {
  /** `grid` — full home gallery; `strip` — compact row for inner pages */
  layout?: "grid" | "strip";
};

export function DairyStoryGallery({ layout = "grid" }: DairyStoryGalleryProps) {
  const tiles = layout === "strip" ? dairyStoryTiles.slice(0, 3) : [...dairyStoryTiles];

  const shellClass =
    layout === "strip"
      ? "border-y border-border bg-muted/25 py-14 sm:py-16"
      : "border-y border-border bg-gradient-to-b from-muted/50 via-background to-muted/30 py-16 sm:py-24";

  const inner = (
    <>
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow={layout === "strip" ? "Operations" : "Bulk & pressurised milk"}
            title={
              layout === "strip"
                ? "How milk moves through our plant."
                : "Pressurised milk, daily chilling, and bulk that buyers recognise."
            }
            description={
              layout === "strip" ? (
                <span>
                  A quick visual of collection, treatment, and dispatch — the same priorities we bring to service and
                  AMC.
                </span>
              ) : (
                <span>
                  These are the rhythms wholesale partners care about: stable pressure steps on the line, rock-solid
                  chilling, and clean handovers into bulk logistics — plus the cultured and tray products that share the
                  same cold chain.
                </span>
              )
            }
          />
        </FadeUp>

        <div
          className={
            layout === "strip"
              ? "mt-10 grid gap-4 sm:grid-cols-3"
              : "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          }
        >
          {tiles.map((tile, index) => (
            <MotionReveal
              key={tile.src}
              delay={layout === "grid" ? index * 0.07 : index * 0.08}
              variant="fadeScale"
              className="group relative overflow-hidden rounded-3xl border border-border/80 bg-muted shadow-md ring-1 ring-black/5"
            >
              <div
                className={
                  layout === "strip"
                    ? "relative aspect-[5/4] min-h-[180px] sm:aspect-[4/3]"
                    : "relative aspect-[4/3] min-h-[200px] sm:min-h-[220px]"
                }
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                  sizes={
                    layout === "strip"
                      ? "(max-width: 640px) 100vw, 33vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/25 to-transparent sm:via-black/15" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">{tile.headline}</p>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-white/95">{tile.caption}</p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </>
  );

  if (layout === "strip") {
    return (
      <div className={shellClass} role="region" aria-label="Dairy operations gallery">
        {inner}
      </div>
    );
  }

  return <section className={shellClass}>{inner}</section>;
}
