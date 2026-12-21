import { awards } from "@/content/awards";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skills } from "@/content/skills";

export type Doc = {
  id: string;
  title: string;
  body: string;
  href: string;
  kind: "Project" | "Experience" | "Skill" | "Credential" | "Fact";
  keywords?: string;
};

/** Everything the "Ask Aditya" box can answer from. Built from /content only. */
export const docs: Doc[] = [
  {
    id: "fact-edu",
    kind: "Fact",
    title: "Education",
    body: `${site.education.degree}, ${site.education.year}, ${site.education.school}, ${site.education.city}. CGPA ${site.education.cgpa}/${site.education.cgpaScale}.`,
    href: "/#about",
    keywords: "college university degree cgpa gpa grades marks study student year btech iter soa",
  },
  {
    id: "fact-status",
    kind: "Fact",
    title: "Availability",
    body: `${site.status.label}: ${site.status.detail}. Actively looking.`,
    href: "/#contact",
    keywords: "hire hiring available internship intern job open looking work",
  },
  {
    id: "fact-location",
    kind: "Fact",
    title: "Location and languages",
    body: `From ${site.location.from}, studying in ${site.location.city}. Speaks ${site.languages.join(" and ")}.`,
    href: "/#about",
    keywords: "where based city location ranchi bhubaneswar odisha india language speak hindi english",
  },
  {
    id: "fact-contact",
    kind: "Fact",
    title: "Contact",
    body: "Email, LinkedIn and GitHub are in the contact section. Use 'Copy email' in this palette.",
    href: "/#contact",
    keywords: "email mail reach contact linkedin github message",
  },
  ...experience.map<Doc>((e) => ({
    id: `exp-${e.id}`,
    kind: "Experience",
    title: `${e.role}, ${e.org}`,
    body: `${e.displayDates} (${e.duration}, ${e.status}). ${e.summary}`,
    href: "/#experience",
    keywords: `${e.tags.join(" ")} ${e.orgNote ?? ""} internship work experience ccl coal india`,
  })),
  ...projects.map<Doc>((p) => ({
    id: `proj-${p.slug}`,
    kind: "Project",
    title: p.title,
    body: `${p.oneLiner}${p.recognition ? ` ${p.recognition}.` : ""} Role: ${p.role}`,
    href: p.caseStudy ? `/projects/${p.slug}` : "/#projects",
    keywords: `${p.tags.join(" ")} ${p.event ?? ""} ${p.team ?? ""} ${p.metrics.map((m) => `${m.value} ${m.label}`).join(" ")} ${p.approach.join(" ")}`,
  })),
  ...awards.map<Doc>((a) => ({
    id: `award-${a.title}`,
    kind: "Credential",
    title: a.title,
    body: `${a.issuer}, ${a.date}.${a.highlight ? ` ${a.highlight}.` : ""}${a.note ? ` ${a.note}.` : ""}`,
    href: "/#credentials",
    keywords: `${a.kind} award certificate hackathon achievement`,
  })),
  ...skills.map<Doc>((s) => ({
    id: `skill-${s.name}`,
    kind: "Skill",
    title: s.name,
    body: s.usedIn?.length
      ? `Used in: ${s.usedIn
          .map((u) => projects.find((p) => p.slug === u)?.title ?? experience.find((e) => e.id === u)?.org ?? u)
          .join(", ")}.`
      : `Part of the ${s.group === "aiml" ? "AI/ML" : s.group} toolkit.`,
    href: "/#skills",
    keywords: "skill stack tech know",
  })),
];

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}%.<\s]/gu, " ");

/** Subsequence fuzzy score for short tokens: rewards contiguous runs and word starts. */
function fuzzy(token: string, hay: string) {
  let ti = 0;
  let score = 0;
  let run = 0;
  for (let i = 0; i < hay.length && ti < token.length; i++) {
    if (hay[i] === token[ti]) {
      run++;
      score += 1 + run + (i === 0 || hay[i - 1] === " " ? 2 : 0);
      ti++;
    } else run = 0;
  }
  return ti === token.length ? score / (hay.length * 0.02 + 1) : 0;
}

const STOP = new Set(["the", "a", "an", "is", "are", "what", "does", "did", "do", "of", "in", "on", "to", "and", "his", "he", "aditya", "ranjan", "your", "you", "with", "for", "how", "about", "tell", "me", "has", "have", "was", "were", "where", "which", "who", "when", "i", "my", "can", "much", "many", "any", "at"]);

export function search(query: string, limit = 6) {
  const tokens = norm(query)
    .split(/\s+/)
    .filter((t) => t && !STOP.has(t));
  if (!tokens.length) return [];
  return docs
    .map((d) => {
      const title = norm(d.title);
      const all = `${title} ${norm(d.body)} ${norm(d.keywords ?? "")}`;
      let score = 0;
      let hits = 0;
      for (const t of tokens) {
        if (title.includes(t)) {
          score += 12;
          hits++;
        } else if (all.includes(t)) {
          score += 6;
          hits++;
        } else if (t.length > 2) {
          const f = Math.max(fuzzy(t, title), fuzzy(t, all) * 0.5);
          if (f > 0.6) {
            score += f;
            hits++;
          }
        }
      }
      return { d, score: hits ? score * (hits / tokens.length) ** 2 : 0 };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .filter((r, _i, all) => r.score >= all[0].score * 0.35)
    .slice(0, limit)
    .map((r) => r.d);
}
