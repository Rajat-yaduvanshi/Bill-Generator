"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LeadershipAvatar } from "@/components/about/LeadershipAvatar";
import type { TeamPerson } from "@/lib/data/team-leadership";

function roleLine(person: TeamPerson): string {
  return `${person.roleShort} (${person.roleFull})`;
}

type TeamPersonCardProps = {
  person: TeamPerson;
  /** Tailwind size classes for the avatar wrapper */
  avatarClass?: string;
};

export function TeamPersonCard({
  person,
  avatarClass = "h-32 w-32 sm:h-36 sm:w-36",
}: TeamPersonCardProps) {
  const reduce = useReducedMotion();
  const label = person.fullName ?? roleLine(person);

  return (
    <motion.li
      className="flex max-w-[14rem] flex-col items-center text-center"
      whileHover={
        reduce ? undefined : { y: -4, transition: { type: "spring", stiffness: 420, damping: 22 } }
      }
    >
      <LeadershipAvatar
        src={person.imageSrc}
        alt={label}
        roleShort={person.roleShort}
        sizeClass={avatarClass}
      />
      {person.fullName ? (
        <>
          <p className="mt-3 text-sm font-semibold tracking-tight text-foreground sm:text-base">{person.fullName}</p>
          <p className="mt-1 text-xs font-medium capitalize leading-snug text-primary sm:text-sm">{roleLine(person)}</p>
        </>
      ) : (
        <p className="mt-3 text-sm font-semibold capitalize leading-snug text-primary sm:text-base">{roleLine(person)}</p>
      )}
    </motion.li>
  );
}
