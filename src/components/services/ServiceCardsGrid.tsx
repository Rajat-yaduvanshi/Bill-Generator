import { MotionReveal } from "@/animations/MotionReveal";
import { Card } from "@/components/ui/Card";
import { services } from "@/lib/data/services";
import { ServiceIcon } from "@/sections/services/ServiceIcons";

type ServiceCardsGridProps = {
  staggerDelay?: number;
  titleLevel?: "h2" | "h3";
  cardClassName?: string;
};

export function ServiceCardsGrid({
  staggerDelay = 0.025,
  titleLevel = "h3",
  cardClassName = "flex h-full gap-4 p-6 sm:p-7",
}: ServiceCardsGridProps) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {services.map((service, index) => (
        <MotionReveal key={service.id} delay={index * staggerDelay * 2.4} variant="slideRight">
          <Card className={cardClassName}>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted">
              <ServiceIcon icon={service.icon} />
            </div>
            <div>
              {titleLevel === "h2" ? (
                <h2 className="text-xl font-semibold tracking-tight text-foreground">{service.title}</h2>
              ) : (
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{service.title}</h3>
              )}
              <p
                className={
                  titleLevel === "h2"
                    ? "mt-3 text-sm leading-relaxed text-muted-foreground"
                    : "mt-2 text-sm leading-relaxed text-muted-foreground"
                }
              >
                {service.description}
              </p>
            </div>
          </Card>
        </MotionReveal>
      ))}
    </div>
  );
}
