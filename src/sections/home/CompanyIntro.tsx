import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CompanyIntro() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Who we are"
            title="Your partner for milk chilling, processing support, and wholesale supply."
            description="We combine daily chilling with pressurised milk handling on our lines, keep temperatures tight through storage, then coordinate bulk dispatch for buyers who need repeatability — not surprises."
          />
        </FadeUp>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { kpi: "24/7", label: "Cold-chain response when loads spike" },
            { kpi: "Batch-first", label: "Clear handovers and dispatch records" },
            { kpi: "Wholesale", label: "Bulk volumes aligned to buyer schedules" },
          ].map((item, index) => (
            <MotionReveal key={item.label} delay={index * 0.07} variant="fadeUp">
              <div className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <p className="text-2xl font-semibold tracking-tight text-primary">{item.kpi}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.label}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
