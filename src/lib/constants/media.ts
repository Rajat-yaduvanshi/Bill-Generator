/**
 * Static image roots under `public/images/`.
 * Place files there, then reference e.g. `${MEDIA.team.founders}/name.jpg` with next/image `src`.
 */
export const MEDIA = {
  brand: "/images/brand",
  team: {
    founders: "/images/team/founders",
    coFounders: "/images/team/co-founders",
    /** Office / admin staff (not IT “admin login”) */
    administrative: "/images/team/administrative",
    /** Directors, heads, other leadership portraits */
    management: "/images/team/management",
  },
  /** Plant, equipment, site photos */
  facility: "/images/facility",
} as const;
