import Image from "next/image";
import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publicImageUrl } from "@/lib/assets/public-image-url";
import { products } from "@/lib/data/products";
import { DairyStoryGallery } from "@/sections/home/DairyStoryGallery";

export function ProductGrid() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Catalog"
            title="Chiller families for dairy and bulk milk operations"
            description="Each line can be tailored to refrigerant choice, footprint, controls platform, and redundancy for collection, processing hold, and wholesale staging. Below are representative configurations we deploy most often."
          />
        </FadeUp>

        <div className="mt-12">
          <DairyStoryGallery layout="strip" />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {products.map((product, index) => (
            <MotionReveal key={product.id} delay={index * 0.08} variant="fadeScale">
              <Card className="overflow-hidden p-0">
                <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
                  <div className="relative min-h-[220px]">
                    <Image
                      src={publicImageUrl(product.imageSrc)}
                      alt={product.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-col p-7">
                    <Badge className="inline-block max-w-full truncate">{product.name}</Badge>
                    <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">{product.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
                    <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                      {product.specs.map((spec) => (
                        <li key={spec} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
