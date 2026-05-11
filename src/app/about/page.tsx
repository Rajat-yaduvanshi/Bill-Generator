import type { Metadata } from "next";
import { FadeUp } from "@/animations/FadeUp";
import { TeamPersonCard } from "@/components/about/TeamPersonCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data/company";
import { founderMembers, leadershipTeam, technicalTeam } from "@/lib/data/team-leadership";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — industrial chiller engineering, delivery, and lifecycle support.`,
};

const milestones = [
  { year: "2008", text: "Founded as a commissioning-first mechanical services team." },
  { year: "2014", text: "Expanded into packaged chiller integration for process industries." },
  { year: "2021", text: "Formalized nationwide AMC operations with digital service reporting." },
  { year: "2026", text: "Investing in controls modernization and energy optimization programs." },
];

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="About"
            title={`${siteConfig.name} is built for long-run reliability.`}
            description="We are a multidisciplinary team of application engineers, field technicians, and project managers — aligned around one outcome: stable thermal performance in real plant conditions."
          />
        </FadeUp>

        <FadeUp delay={0.08} className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-border bg-muted/40 p-8 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">What we optimize for</h2>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <li>Safe startups, clean handovers, and operator clarity.</li>
              <li>Energy performance that survives fouling and part-load reality.</li>
              <li>Serviceability — because downtime is measured in minutes.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Values</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-foreground">Integrity</dt>
                <dd className="text-muted-foreground">We document what we observe — not what is convenient.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Precision</dt>
                <dd className="text-muted-foreground">Controls tuning and hydraulics matter as much as equipment tags.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Partnership</dt>
                <dd className="text-muted-foreground">We align incentives with uptime, not with change orders.</dd>
              </div>
            </dl>
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-16">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Leadership</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Guided by operators who have lived commissioning, outages, and long-run plant economics.
          </p>

          <div className="mt-12">
            <div>
              <h3 className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Founding members
              </h3>
              <ul className="mt-8 flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-16 md:gap-24">
                {founderMembers.map((person) => (
                  <TeamPersonCard
                    key={person.roleShort + (person.fullName ?? "")}
                    person={person}
                    avatarClass="h-40 w-40 sm:h-44 sm:w-44"
                  />
                ))}
              </ul>
            </div>

            <div className="mt-14">
              <h3 className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Leadership team
              </h3>
              <ul className="mx-auto mt-8 grid max-w-xl grid-cols-2 justify-items-center gap-x-4 gap-y-10 sm:max-w-2xl lg:max-w-4xl lg:grid-cols-4">
                {leadershipTeam.map((person) => (
                  <TeamPersonCard key={person.roleShort + (person.fullName ?? "")} person={person} />
                ))}
              </ul>
            </div>

            <div className="mt-14">
              <h3 className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Technical team
              </h3>
              <ul className="mt-8 flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-16 md:gap-24">
                {technicalTeam.map((person) => (
                  <TeamPersonCard key={person.roleShort + (person.fullName ?? "")} person={person} />
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.12} className="mt-16">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Timeline</h2>
          <div className="mt-6 space-y-6 border-l border-border pl-6">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-border bg-white" />
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{m.year}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
