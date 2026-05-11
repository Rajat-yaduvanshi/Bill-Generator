import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            align="center"
            eyebrow="Testimonials"
            title="Trusted by teams who measure cold chain in dispatch windows, not slogans."
            className="mx-auto"
          />
        </FadeUp>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <MotionReveal key={t.id} delay={index * 0.08} variant="fadeScale" className="h-full">
              <Card hoverLift className="h-full p-7">
                <p className="text-sm leading-relaxed text-foreground">“{t.quote}”</p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold text-foreground">{t.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role}, {t.company}
                  </p>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
