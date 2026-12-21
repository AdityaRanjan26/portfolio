export const sections = [
  { id: "about", num: "01", label: "About" },
  { id: "experience", num: "02", label: "Experience" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "skills", num: "04", label: "Skills" },
  { id: "credentials", num: "05", label: "Credentials" },
  { id: "contact", num: "06", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
