/**
 * Identity, links and contact. Edit here; components read from this file.
 */
export const site = {
  name: "Aditya Ranjan",
  title: "AI/ML Engineer & Builder",
  url: "https://portfolio-sooty-chi-78.vercel.app",
  description:
    "Aditya Ranjan is an AI/ML engineer and B.Tech CSE (AI/ML) student at SOA University (ITER), building RAG systems on local LLMs, liquid neural networks for time series, and hackathon-tested risk engines. Open to AI/ML internships.",
  location: {
    city: "Bhubaneswar",
    region: "Odisha",
    country: "IN",
    from: "Ranchi",
    timezone: "Asia/Kolkata",
    tzLabel: "IST",
  },
  languages: ["English", "Hindi"],
  status: {
    open: true,
    label: "Open to AI/ML internships",
    detail: "ML, NLP, LLM pipelines, applied AI",
  },
  education: {
    degree: "B.Tech CSE (AI/ML)",
    year: "3rd year",
    school: "SOA University (ITER)",
    city: "Bhubaneswar",
    cgpa: "9.24",
    cgpaScale: "10",
  },
  /**
   * The email is stored split so it never appears as one string in the HTML.
   * It is assembled in the browser (see lib/email.ts).
   */
  emailParts: ["adityaranjan4626", "gmail.com"] as const,
  /**
   * Phone: only shown as a click-to-copy item in the footer, assembled at runtime.
   * TODO(Aditya): add your phone digits here as groups, e.g. ["+91", "98xxx", "xxxxx"].
   * Leave the array empty to hide the item entirely.
   */
  phoneParts: [] as readonly string[],
  socials: {
    github: "https://github.com/AdityaRanjan26",
    linkedin: "https://www.linkedin.com/in/aditya-ranjan-b541ba380",
  },
  /** Drop your PDF at public/Aditya-Ranjan-Resume.pdf. The /resume route serves it. */
  resumePath: "/Aditya-Ranjan-Resume.pdf",
} as const;

export type Site = typeof site;
