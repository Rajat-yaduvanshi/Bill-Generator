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
            title="Engineering-first chiller partner for modern industry."
            description="From concept to commissioning, we align thermal performance with your process constraints, safety standards, and operating economics — then stay on call through the asset lifecycle."
          />
        </FadeUp>
        <FadeUp delay={0.08} className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { kpi: "24/7", label: "Critical response mindset" },
            { kpi: "ISO-ready", label: "Documentation discipline" },
            { kpi: "Pan-India", label: "Field service footprint" },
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
