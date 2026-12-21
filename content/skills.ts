export type SkillGroupId = "languages" | "aiml" | "build" | "tools";

export type Skill = {
  name: string;
  group: SkillGroupId;
  /**
   * Evidence: project slugs or experience ids where this skill was used.
   * Tiers on the page are derived from this, not from self-rated percentages.
   */
  usedIn?: string[];
  /** Shorter label for the graph view. */
  short?: string;
  /** Only set when you are confident. Shown as "Advanced". */
  advanced?: boolean;
};

export const skillGroups: { id: SkillGroupId; label: string; code: string }[] = [
  { id: "aiml", label: "AI / ML", code: "ML" },
  { id: "languages", label: "Languages", code: "LANG" },
  { id: "build", label: "Build", code: "BLD" },
  { id: "tools", label: "Tools", code: "TOOL" },
];

export const skills: Skill[] = [
  // Languages
  { name: "Python", group: "languages", advanced: true, usedIn: ["ccl", "lnn-stock-prediction"] },
  { name: "Java", group: "languages" },
  { name: "JavaScript / TypeScript", short: "JS / TS", group: "languages" },
  { name: "SQL / MySQL", group: "languages" },
  { name: "DSA & competitive programming", short: "DSA & CP", group: "languages" },
  // AI / ML
  { name: "PyTorch", group: "aiml", usedIn: ["lnn-stock-prediction"] },
  { name: "RAG", group: "aiml", usedIn: ["ccl"] },
  { name: "LLMs (local via Ollama + hosted APIs)", short: "LLMs (local + hosted)", group: "aiml", usedIn: ["ccl", "temporal-risk-radar"] },
  { name: "NLP & Transformers", group: "aiml", usedIn: ["ccl"] },
  { name: "Time-series forecasting", group: "aiml", usedIn: ["lnn-stock-prediction"] },
  { name: "Liquid neural networks", group: "aiml", usedIn: ["lnn-stock-prediction"] },
  { name: "Anomaly detection", group: "aiml" },
  { name: "Knowledge graphs", group: "aiml", usedIn: ["temporal-risk-radar"] },
  // Build
  { name: "Next.js", group: "build", usedIn: ["juvo"] },
  { name: "React", group: "build" },
  { name: "Tailwind", group: "build" },
  { name: "FastAPI", group: "build" },
  { name: "Firebase", group: "build", usedIn: ["juvo"] },
  { name: "n8n", group: "build", usedIn: ["juvo"] },
  { name: "REST APIs", group: "build" },
  // Tools
  { name: "Git / GitHub", group: "tools" },
  { name: "Colab", group: "tools" },
  { name: "Pandas", group: "tools" },
  { name: "NumPy", group: "tools" },
];

export type Tier = "Advanced" | "Shipped in work" | "Toolkit";

export const tierOf = (s: Skill): Tier =>
  s.advanced ? "Advanced" : s.usedIn?.length ? "Shipped in work" : "Toolkit";
