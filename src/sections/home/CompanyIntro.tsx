import { FadeUp } from "@/animations/FadeUp";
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
            description="We keep milk at the right temperature through processing and storage, then coordinate bulk dispatch for institutional buyers, distributors, and dairy channels that need repeatability — not surprises."
          />
        </FadeUp>
        <FadeUp delay={0.08} className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { kpi: "24/7", label: "Cold-chain response when loads spike" },
            { kpi: "Batch-first", label: "Clear handovers and dispatch records" },
            { kpi: "Wholesale", label: "Bulk volumes aligned to buyer schedules" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <p className="text-2xl font-semibold tracking-tight text-primary">{item.kpi}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </FadeUp>
      </Container>
    </section>
  );
}
