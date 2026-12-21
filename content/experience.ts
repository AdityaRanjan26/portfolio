export type Experience = {
  id: string;
  role: string;
  org: string;
  orgNote?: string;
  start: string; // ISO date
  end: string; // ISO date
  displayDates: string;
  duration: string;
  status: "completed" | "ongoing";
  summary: string;
  highlights: string[];
  tags: string[];
};

/**
 * Keep the CCL description generic: no internal project names,
 * specific regulations or deployment architecture.
 */
export const experience: Experience[] = [
  {
    id: "ccl",
    role: "ML Intern",
    org: "Central Coalfields Limited",
    orgNote: "Coal India PSU",
    start: "2026-06-15",
    end: "2026-07-30",
    displayDates: "15 Jun 2026 to 30 Jul 2026",
    duration: "6 weeks",
    status: "completed",
    summary:
      "Built an air-gapped RAG/LLM system that helps teams find safety and compliance information in regulatory documents. It runs entirely on local LLMs: zero external API calls, and no data leaves the network.",
    highlights: [
      "Retrieval-augmented generation over regulatory documents",
      "Runs entirely on local LLMs, with zero external API calls",
      "Air-gapped: no data leaves the network",
    ],
    tags: ["Python", "RAG", "LLMs", "NLP", "Air-gapped systems"],
  },
];

export type Milestone = {
  id: string;
  when: string;
  title: string;
  org: string;
  detail: string;
  kind: "now" | "work" | "program" | "competition" | "education";
  /** Links the milestone to an experience entry (expanded card) or a project page. */
  experienceId?: string;
  projectSlug?: string;
};

/** Vertical timeline, newest first. */
export const milestones: Milestone[] = [
  {
    id: "now",
    when: "Now",
    title: "Open to AI/ML internships",
    org: "ML, NLP, LLM pipelines, applied AI",
    detail: "3rd year of B.Tech CSE (AI/ML). Looking for a team with hard, applied problems.",
    kind: "now",
  },
  {
    id: "wf",
    when: "Dec 2026",
    title: "Top 20, interview round",
    org: 'Wells Fargo Code"IT"On Hackathon 2026',
    detail: "Temporal Risk Radar with Team T19 (farGOATS).",
    kind: "competition",
    projectSlug: "temporal-risk-radar",
  },
  {
    id: "mlss",
    when: "Jul to Aug 2026",
    title: "Amazon ML Summer School",
    org: "Amazon",
    detail: "Completed the 2026 program.",
    kind: "program",
  },
  {
    id: "ccl",
    when: "Jun to Jul 2026",
    title: "ML Intern",
    org: "Central Coalfields Limited",
    detail: "",
    kind: "work",
    experienceId: "ccl",
  },
  {
    id: "btech",
    when: "Ongoing",
    title: "B.Tech CSE (AI/ML)",
    org: "SOA University (ITER), Bhubaneswar",
    detail: "3rd year. CGPA 9.24 / 10.",
    kind: "education",
  },
];
