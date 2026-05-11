import type { Metadata } from "next";
import { FadeUp } from "@/animations/FadeUp";
import { MotionReveal } from "@/animations/MotionReveal";
import { TeamPersonCard } from "@/components/about/TeamPersonCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data/company";
import { founderMembers, leadershipTeam, technicalTeam } from "@/lib/data/team-leadership";
import { DairyStoryGallery } from "@/sections/home/DairyStoryGallery";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — dairy chilling, milk processing support, wholesale supply, and lifecycle service.`,
};

const milestones = [
  { year: "2008", text: "Founded as a commissioning-first team focused on milk chilling and collection-point reliability." },
  { year: "2014", text: "Expanded into packaged chillers, bulk storage, and wholesale dispatch coordination for dairy buyers." },
  { year: "2021", text: "Formalized nationwide AMC with digital service reporting aligned to cold-chain expectations." },
  { year: "2026", text: "Investing in controls modernization, setpoint stability, and energy performance across processing and hold." },
];

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="About"
            title={`${siteConfig.name} is built for dependable milk chilling and wholesale supply.`}
            description="We are application engineers, refrigeration technicians, and project managers — aligned around one outcome: stable temperatures from processing through bulk dispatch, in real dairy plant conditions."
          />
        </FadeUp>

        <div className="mt-14">
          <DairyStoryGallery layout="strip" />
        </div>

        <MotionReveal delay={0.04} variant="fadeScale" className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-border bg-muted/40 p-8 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">What we optimize for</h2>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <li>Hygienic startups, clean handovers, and clear operator runbooks for chilling and hold.</li>
              <li>Temperature stability through collection surges, CIP cycles, and part-load operation.</li>
              <li>Dispatch-ready serviceability — wholesale windows do not wait on spare parts roulette.</li>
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
                <dd className="text-muted-foreground">Setpoints, hydraulics, and controls tuning matter as much as nameplate capacity for milk quality.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Partnership</dt>
                <dd className="text-muted-foreground">We align incentives with cold-chain uptime and wholesale commitments — not paperwork churn.</dd>
              </div>
            </dl>
          </div>
        </MotionReveal>

        <FadeUp delay={0.1} className="mt-16">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Leadership</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Guided by people who have lived commissioning, peak collection nights, wholesale dispatch pressure, and long-run plant economics.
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
            {milestones.map((m, i) => (
              <MotionReveal key={m.year} delay={i * 0.1} variant="fadeUp" className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-border bg-white" />
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{m.year}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground">{m.text}</p>
              </MotionReveal>
            ))}
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
