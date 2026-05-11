import type { Metadata } from "next";
import { FadeUp } from "@/animations/FadeUp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";
import { siteConfig } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Services",
  description: `Installation, maintenance, repair, and AMC programs by ${siteConfig.name}.`,
};

export default function ServicesPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Services"
            title="Field services engineered around your operating calendar."
            description="Whether you are ramping a new line or stabilizing an aging asset base, we bring structured workflows, OEM-grade parts discipline, and transparent reporting."
          />
        </FadeUp>

        <ServiceCardsGrid titleLevel="h2" cardClassName="flex h-full gap-4 p-7" staggerDelay={0.025} />
      </Container>
    </section>
  );
}
