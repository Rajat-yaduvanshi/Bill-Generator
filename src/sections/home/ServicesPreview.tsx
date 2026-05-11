import Link from "next/link";
import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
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
            title="Keep your chilling plant and wholesale lanes running."
            description="Installation through AMC — one accountable partner for chiller health, controls stability, and the uptime your bulk buyers expect."
          />
        </FadeUp>

        <ServiceCardsGrid />

        <MotionReveal variant="fadeUp" delay={0.06} className="mt-10">
          <Link prefetch href="/services" className="inline-flex text-sm font-semibold text-primary hover:underline">
            Explore all services
          </Link>
        </MotionReveal>
      </Container>
    </section>
  );
}
