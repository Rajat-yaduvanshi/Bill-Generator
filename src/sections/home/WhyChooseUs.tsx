import { FadeUp } from "@/animations/FadeUp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Disciplined delivery",
    body: "Structured commissioning checklists, transparent sign-offs, and clean handover packs — built for audits and capex governance.",
  },
  {
    title: "Industrial-grade design",
    body: "Equipment selection driven by operating hours, fouling risk, redundancy strategy, and future expansion — not brochure ratings alone.",
  },
  {
    title: "Service continuity",
    body: "AMCs with measurable SLAs, digital service logs, and stocked critical spares to shorten mean time to restore.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-border bg-primary py-16 text-primary-foreground sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Why Shri Durga"
            title="Apple-smooth execution. Industrial seriousness."
            description="We keep interfaces calm and motion purposeful — while engineering decisions stay conservative, documented, and plant-first."
            className="[&_.section-eyebrow]:text-primary-foreground/80"
            titleClassName="text-primary-foreground"
            descriptionClassName="text-primary-foreground/80"
          />
        </FadeUp>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <FadeUp
              key={reason.title}
              delay={index * 0.06}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold tracking-tight">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">{reason.body}</p>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
