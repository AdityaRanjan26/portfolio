import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillGraph } from "./SkillGraph";

export function Skills() {
  const work = [
    ...experience.map((e) => ({ id: e.id, label: `${e.role} · CCL` })),
    ...projects.map((p) => ({ id: p.slug, label: p.shortTitle })),
  ];
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-x scroll-mt-20 py-20 md:py-32">
      <SectionHeader
        id="skills-title"
        num="04"
        label="Skills"
        title={
          <>
            A skill graph, <span className="text-muted">not a bar chart.</span>
          </>
        }
        kicker="No self-rated percentages. A skill counts as shipped only when it is linked to real work below."
      />
      <div data-reveal>
        <SkillGraph work={work} />
      </div>
    </section>
  );
}
