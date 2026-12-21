export type Award = {
  title: string;
  issuer: string;
  date: string;
  kind: "Competition" | "Program" | "Certification";
  highlight?: string;
  note?: string;
  /** Project slug, if this award came from a project. */
  project?: string;
};

export const awards: Award[] = [
  {
    title: 'Code"IT"On Hackathon 2026',
    issuer: "Wells Fargo",
    date: "Dec 2026",
    kind: "Competition",
    highlight: "Top 20",
    note: "Temporal Risk Radar, reached the interview round",
    project: "temporal-risk-radar",
  },
  {
    title: "SOA IDEATHON 2026",
    issuer: "SOA University",
    date: "2026",
    kind: "Competition",
    highlight: "Top 10 / 450+",
    note: "Avaran, runner-up cash prize of INR 5,000",
    project: "avaran",
  },
  {
    title: "Amazon ML Summer School 2026",
    issuer: "Amazon",
    date: "Jul to Aug 2026",
    kind: "Program",
    highlight: "Completed",
  },
  {
    title: "HackEnigma@ITER",
    issuer: "SOA University (ITER)",
    date: "Sep 2025",
    kind: "Competition",
    highlight: "Top 50",
    note: "Juvo",
    project: "juvo",
  },
  {
    title: "HackOdisha 5.0",
    issuer: "State level, Odisha",
    date: "Aug 2025",
    kind: "Competition",
    highlight: "State level",
  },
  {
    title: "Getting Started with AI",
    issuer: "IBM",
    date: "Mar 2026",
    kind: "Certification",
  },
  {
    title: "Prime AIML Track",
    issuer: "Apna College",
    date: "Nov 2025 onward",
    kind: "Program",
  },
];
