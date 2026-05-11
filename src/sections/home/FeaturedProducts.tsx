import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publicImageUrl } from "@/lib/assets/public-image-url";
import { products } from "@/lib/data/products";

export function FeaturedProducts() {
  return (
    <section className="border-y border-border bg-muted/40 py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Products"
            title="Chiller lines built for dairies and bulk milk duty"
            description="Representative packages sized for collection windows, processing peaks, and storage — configured to your thermal profile, redundancy needs, and wholesale dispatch rhythm."
          />
        </FadeUp>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <MotionReveal key={product.id} delay={index * 0.06} variant="fadeScale" className="h-full">
              <Card className="flex h-full flex-col overflow-hidden p-0">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={publicImageUrl(product.imageSrc)}
                    alt={product.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{product.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
                  <Link
                    prefetch
                    href="/products"
                    className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
                  >
                    Details
                  </Link>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
