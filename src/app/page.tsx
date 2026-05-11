import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/company";
import { CompanyIntro } from "@/sections/home/CompanyIntro";
import { ContactCta } from "@/sections/home/ContactCta";
import { FeaturedProducts } from "@/sections/home/FeaturedProducts";
import { HeroHome } from "@/sections/home/HeroHome";
import { ServicesPreview } from "@/sections/home/ServicesPreview";
import { Testimonials } from "@/sections/home/Testimonials";
import { WhyChooseUs } from "@/sections/home/WhyChooseUs";

export const metadata: Metadata = {
  title: "Home",
  description: `${siteConfig.name} — ice, industrial chillers, installation, and lifecycle support.`,
};

export default function Home() {
  return (
    <>
      <HeroHome />
      <CompanyIntro />
      <FeaturedProducts />
      <ServicesPreview />
      <WhyChooseUs />
      <Testimonials />
      <ContactCta />
    </>
  );
}
