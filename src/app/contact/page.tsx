import type { Metadata } from "next";
import { MotionReveal } from "@/animations/MotionReveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} for wholesale milk supply, chilling capacity, AMC, and dispatch planning.`,
};

export default function ContactPage() {
  const subject = encodeURIComponent(`Inquiry — ${siteConfig.name}`);
  const mailto = `mailto:${siteConfig.email}?subject=${subject}`;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr]">
          <MotionReveal variant="slideRight">
            <SectionHeading
              eyebrow="Contact"
              title="Tell us about volumes, chilling needs, and dispatch timelines."
              description="This site is static for now — use email or phone for fastest routing. A structured intake form will arrive when backend integration is enabled."
            />
            <div className="mt-8 space-y-3 text-sm text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">Phone:</span>{" "}
                <a className="hover:text-foreground" href={`tel:${siteConfig.phone.replace(/[\s-]/g, "")}`}>
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-foreground">Email:</span>{" "}
                <a className="hover:text-foreground" href={mailto}>
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <span className="font-semibold text-foreground">Office:</span> {siteConfig.address}
              </p>
            </div>
          </MotionReveal>

          <MotionReveal variant="slideLeft" delay={0.1}>
            <ContactForm />
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
