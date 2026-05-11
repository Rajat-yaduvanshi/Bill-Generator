import type { Metadata } from "next";
import { FadeUp } from "@/animations/FadeUp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";
import { siteConfig } from "@/lib/data/company";
import { DairyStoryGallery } from "@/sections/home/DairyStoryGallery";

export const metadata: Metadata = {
  title: "Services",
  description: `Installation, maintenance, repair, and AMC for chilling plant and wholesale dairy operations by ${siteConfig.name}.`,
};

export default function ServicesPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Services"
            title="Field services around collection peaks, processing holds, and dispatch days."
            description="Whether you are adding chilling capacity or stabilizing an aging plant, we bring structured workflows, OEM-grade parts discipline, and reporting your wholesale partners can follow."
          />
        </FadeUp>

        <div className="mt-14">
          <DairyStoryGallery layout="strip" />
        </div>

        <ServiceCardsGrid titleLevel="h2" cardClassName="flex h-full gap-4 p-7" staggerDelay={0.025} />
      </Container>
    </section>
  );
}
