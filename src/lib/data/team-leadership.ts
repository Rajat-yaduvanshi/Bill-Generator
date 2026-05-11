/**
 * About page — founding members, leadership team, technical team (stacked sections). `imageSrc` is under `/public`.
 */
export type TeamPerson = {
  /** Person name; `null` if only the role line is emphasised (e.g. vacant CTO / MD). */
  fullName: string | null;
  /** Short title, e.g. CEO — shown with full form in brackets in the UI. */
  roleShort: string;
  /** Full expansion for display: `CEO (Chief Executive Officer)`. */
  roleFull: string;
  imageSrc: string;
};

/** Founder first, then co-founder. */
export const founderMembers: readonly TeamPerson[] = [
  {
    fullName: "Mr. Surendra Singh",
    roleShort: "Founder",
    roleFull: "Founding member",
    imageSrc: "/images/team/founders/founder.jpeg",
  },
  {
    fullName: "Mr. Yadavendra Singh",
    roleShort: "Co-Founder",
    roleFull: "Co-founding member",
    imageSrc: "/images/team/co-founders/co-founder.jpeg",
  },
];

/** Chairman, CEO, COO, President */
export const leadershipTeam: readonly TeamPerson[] = [
  {
    fullName: "Mr. Hutendra Singh",
    roleShort: "Chairman",
    roleFull: "Board chairman",
    imageSrc: "/images/team/chairman/chaiman.png",
  },
  {
    fullName: "Mr. Tarun Yadav",
    roleShort: "CEO",
    roleFull: "Chief executive officer",
    imageSrc: "/images/team/ceo/ceo.png",
  },
  {
    fullName: "Mr. Gulshan Yadav",
    roleShort: "COO",
    roleFull: "Chief operating officer",
    imageSrc: "/images/team/coo/coo.png",
  },
  {
    fullName: "Mr. Pawan Yadav",
    roleShort: "President",
    roleFull: "Corporate president",
    imageSrc: "/images/team/president/president.png",
  },
];

/** CTO, MD */
export const technicalTeam: readonly TeamPerson[] = [
  {
    fullName: null,
    roleShort: "CTO",
    roleFull: "Chief technology officer",
    imageSrc: "/images/team/cto/cto.jpeg",
  },
  {
    fullName: null,
    roleShort: "MD",
    roleFull: "Managing director",
    imageSrc: "/images/team/md/md.jpeg",
  },
];
