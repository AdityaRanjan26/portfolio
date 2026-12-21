export type ProjectLinks = {
  /** Only links with a real URL render a button. */
  github?: string;
  live?: string;
  writeup?: string;
};

export type ArchNode = {
  id: string;
  label: string;
  sub?: string;
  /** Grid position in a 0..100 x 0..100 box. */
  x: number;
  y: number;
  tone?: "input" | "core" | "model" | "output";
};

export type ArchEdge = { from: string; to: string; label?: string };

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  oneLiner: string;
  tagline?: string;
  kind: "Team" | "Solo research";
  team?: string;
  event?: string;
  date: string;
  recognition?: string;
  metrics: Metric[];
  problem: string;
  approach: string[];
  results: string[];
  role: string;
  tags: string[];
  links: ProjectLinks;
  architecture: { nodes: ArchNode[]; edges: ArchEdge[] };
  /** Which interactive visual the card shows. */
  visual: "radar" | "avaran" | "lnn" | "juvo";
  /** Top projects get a /projects/[slug] case-study page. */
  caseStudy: boolean;
};

/** Ordered by impact. */
export const projects: Project[] = [
  {
    slug: "temporal-risk-radar",
    title: "Temporal Risk Radar",
    shortTitle: "Risk Radar",
    oneLiner:
      "A hybrid system that detects risk signals which only become visible as they develop over time.",
    tagline: "We catch the whisper before it's a fire.",
    kind: "Team",
    team: "Team T19 (farGOATS)",
    event: 'Wells Fargo Code"IT"On Hackathon 2026',
    date: "5 to 6 Dec 2026",
    recognition: "Top 20, reached the interview round",
    metrics: [
      { value: "Top 20", label: 'Wells Fargo Code"IT"On 2026' },
      { value: "3-part", label: "Hybrid architecture" },
    ],
    problem:
      'The problem statement was "Temporal Emergence: detecting risk signals that develop over time". A single event can look harmless; the risk is in how a pattern builds up across time.',
    approach: [
      "Knowledge graph: entities and their relationships, so a signal is read in context rather than in isolation.",
      "Deterministic temporal scoring: a transparent, repeatable score for how a pattern evolves over time.",
      "LLM explainer: turns the graph and the score into a plain-language explanation of why something was flagged.",
    ],
    results: [
      'Team reached the Top 20 at the Wells Fargo Code"IT"On Hackathon 2026.',
      "Advanced to the interview round.",
    ],
    role: "Built the frontend, and contributed to the logic design and the ML side of the system.",
    tags: ["Knowledge graphs", "Temporal scoring", "LLMs", "Frontend"],
    links: {},
    architecture: {
      nodes: [
        { id: "sig", label: "Signals", sub: "events over time", x: 8, y: 50, tone: "input" },
        { id: "kg", label: "Knowledge graph", sub: "entities + relations", x: 36, y: 22, tone: "core" },
        { id: "ts", label: "Temporal scoring", sub: "deterministic", x: 36, y: 78, tone: "core" },
        { id: "llm", label: "LLM explainer", sub: "why it was flagged", x: 66, y: 50, tone: "model" },
        { id: "ui", label: "Frontend", sub: "explanations", x: 92, y: 50, tone: "output" },
      ],
      edges: [
        { from: "sig", to: "kg" },
        { from: "sig", to: "ts" },
        { from: "kg", to: "ts" },
        { from: "kg", to: "llm" },
        { from: "ts", to: "llm" },
        { from: "llm", to: "ui" },
      ],
    },
    visual: "radar",
    caseStudy: true,
  },
  {
    slug: "avaran",
    title: "Avaran",
    shortTitle: "Avaran",
    oneLiner: "A fraud-risk engine that detects coercion before a money transfer goes through.",
    kind: "Team",
    event: "SOA IDEATHON 2026",
    date: "2026",
    recognition: "Top 10 of 450+ teams, runner-up cash prize of INR 5,000",
    metrics: [
      { value: "Top 10", label: "of 450+ teams" },
      { value: "₹5,000", label: "Runner-up prize" },
      { value: "Day 1", label: "Works from first use" },
    ],
    problem:
      "People get pressured or tricked into sending money. By the time a transfer is made it is usually too late, so the check has to happen before the payment.",
    approach: [
      "Every payment is scored as low, medium or high risk.",
      "Low risk goes straight through to a UPI app picker.",
      "Medium risk shows a warning but lets the user continue.",
      "High risk shows a warning and sends an approval request to a trusted contact.",
      "The model learns the user's payment pattern over time.",
      "A passbook PDF upload trains the model instantly, so it works from day 1 instead of waiting for history.",
    ],
    results: [
      "Top 10 out of 450+ teams at SOA IDEATHON 2026.",
      "Runner-up cash prize of INR 5,000.",
    ],
    role: "Frontend, plus the ML work: the initial stage and model training.",
    tags: ["Fraud detection", "Risk scoring", "Behavioural modelling", "Frontend"],
    links: {},
    architecture: {
      nodes: [
        { id: "pdf", label: "Passbook PDF", sub: "cold start", x: 8, y: 24, tone: "input" },
        { id: "tx", label: "Payment", sub: "intent to pay", x: 8, y: 76, tone: "input" },
        { id: "prof", label: "User pattern", sub: "learned over time", x: 38, y: 24, tone: "core" },
        { id: "risk", label: "Risk model", sub: "low / med / high", x: 50, y: 66, tone: "model" },
        { id: "upi", label: "UPI picker", sub: "low", x: 90, y: 16, tone: "output" },
        { id: "warn", label: "Warn", sub: "medium", x: 90, y: 50, tone: "output" },
        { id: "trust", label: "Trusted contact", sub: "high: approval", x: 90, y: 84, tone: "output" },
      ],
      edges: [
        { from: "pdf", to: "prof" },
        { from: "prof", to: "risk" },
        { from: "tx", to: "risk" },
        { from: "risk", to: "upi" },
        { from: "risk", to: "warn" },
        { from: "risk", to: "trust" },
      ],
    },
    visual: "avaran",
    caseStudy: true,
  },
  {
    slug: "lnn-stock-prediction",
    title: "LNN Stock Prediction",
    shortTitle: "LNN Forecaster",
    oneLiner:
      "A Liquid Neural Network for stock direction prediction that beat LSTM and Transformer baselines.",
    kind: "Solo research",
    date: "Research project",
    recognition: "Outperformed LSTM and Transformer baselines (p < 0.05)",
    metrics: [
      { value: "58.77%", label: "Directional accuracy" },
      { value: "p < 0.05", label: "vs LSTM + Transformer" },
      { value: "45", label: "IDX stocks, 7 years" },
    ],
    problem:
      "Financial time series are noisy and non-stationary. The question: can a continuous-time Liquid Neural Network predict next-step direction better than standard sequence models?",
    approach: [
      "LTC (liquid time-constant) cells with NCP (neural circuit policy) wiring as the core recurrent model.",
      "A CNN feature extractor in front of the liquid layer.",
      "Multi-head attention over the sequence.",
      "47 features selected with mutual information.",
      "45 Indonesian (IDX) stocks, 7 years of data.",
      "3-seed ensemble for stable results. Built in PyTorch.",
    ],
    results: [
      "58.77% directional accuracy.",
      "Outperformed LSTM and Transformer baselines, statistically significant at p < 0.05.",
    ],
    role: "Solo: research question, architecture, feature pipeline, training and evaluation.",
    tags: ["PyTorch", "LTC / NCP", "CNN", "Multi-head attention", "Time series"],
    links: {},
    architecture: {
      nodes: [
        { id: "data", label: "IDX data", sub: "45 stocks, 7 yrs", x: 8, y: 50, tone: "input" },
        { id: "mi", label: "MI selection", sub: "47 features", x: 28, y: 50, tone: "core" },
        { id: "cnn", label: "CNN", sub: "feature extractor", x: 48, y: 22, tone: "core" },
        { id: "ltc", label: "LTC + NCP", sub: "liquid layer", x: 48, y: 78, tone: "model" },
        { id: "att", label: "Multi-head attn", x: 70, y: 50, tone: "model" },
        { id: "out", label: "Direction", sub: "3-seed ensemble", x: 92, y: 50, tone: "output" },
      ],
      edges: [
        { from: "data", to: "mi" },
        { from: "mi", to: "cnn" },
        { from: "cnn", to: "ltc" },
        { from: "ltc", to: "att" },
        { from: "att", to: "out" },
      ],
    },
    visual: "lnn",
    caseStudy: true,
  },
  {
    slug: "juvo",
    title: "Juvo",
    shortTitle: "Juvo",
    oneLiner: "An AI mental wellness platform with multimodal insights and crisis alerts.",
    kind: "Team",
    event: "HackEnigma@ITER",
    date: "Sep 2025",
    recognition: "Top 50 at HackEnigma@ITER",
    metrics: [{ value: "Top 50", label: "HackEnigma@ITER, Sep 2025" }],
    problem:
      "Mental wellness support that reads both what people write and what they say, and escalates when it detects a possible crisis.",
    approach: [
      "Multimodal insights from text and voice input.",
      "Crisis alerts through n8n webhooks.",
      "Built with Next.js, Firebase and Genkit.",
    ],
    results: ["Top 50 at HackEnigma@ITER (Sep 2025)."],
    role: "Team member.",
    tags: ["Next.js", "Firebase", "Genkit", "n8n"],
    links: {},
    architecture: {
      nodes: [
        { id: "in", label: "Text + voice", x: 10, y: 50, tone: "input" },
        { id: "gk", label: "Genkit", sub: "AI insights", x: 42, y: 30, tone: "model" },
        { id: "fb", label: "Firebase", x: 42, y: 74, tone: "core" },
        { id: "n8n", label: "n8n webhook", sub: "crisis alert", x: 86, y: 50, tone: "output" },
      ],
      edges: [
        { from: "in", to: "gk" },
        { from: "gk", to: "fb" },
        { from: "gk", to: "n8n" },
      ],
    },
    visual: "juvo",
    caseStudy: false,
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
