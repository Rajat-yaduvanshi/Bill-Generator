import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Hygienic, documented handovers",
    body: "Clear startup routines, temperature logs, and dispatch discipline — so your wholesale partners see consistency batch to batch.",
  },
  {
    title: "Duty-built chilling",
    body: "Equipment choices driven by collection surges, storage hold times, and peak processing — not catalog ratings alone.",
  },
  {
    title: "Supply continuity",
    body: "AMCs with responsive field support and stocked spares so cold-chain gaps do not become missed delivery windows.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-border bg-primary py-16 text-primary-foreground sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Why Shri Durga"
            title="Wholesale-grade reliability. Dairy-first thinking."
            description="We combine calm operations with conservative engineering — temperature, hygiene, and dispatch commitments stay aligned with what bulk buyers actually measure."
            className="[&_.section-eyebrow]:text-primary-foreground/80"
            titleClassName="text-primary-foreground"
            descriptionClassName="text-primary-foreground/80"
          />
        </FadeUp>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <MotionReveal key={reason.title} delay={index * 0.09} variant="fadeScale">
              <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
                <h3 className="text-lg font-semibold tracking-tight">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">{reason.body}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
