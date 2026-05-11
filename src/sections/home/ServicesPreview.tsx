import Link from "next/link";
import { FadeUp } from "@/animations/FadeUp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";

export function ServicesPreview() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Services"
            title="Lifecycle support that keeps capacity where you need it."
            description="Installation through AMC — one accountable partner for mechanical integrity, controls health, and energy performance."
          />
        </FadeUp>

        <ServiceCardsGrid />

        <FadeUp delay={0.04} className="mt-10">
          <Link prefetch href="/services" className="text-sm font-semibold text-primary hover:underline">
            Explore all services
          </Link>
        </FadeUp>
      </Container>
    </section>
  );
}
