import { projects } from "@/content/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { ProjectIndex } from "./ProjectIndex";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-x scroll-mt-20 py-20 md:py-32">
      <SectionHeader
        id="projects-title"
        num="03"
        label="Projects"
        title={
          <>
            Selected work, <span className="text-gradient">ordered by impact.</span>
          </>
        }
        kicker="Each card shows the system the way I think about it: the problem, the architecture, the result, and what I actually built."
      />
      <div className="grid gap-10 xl:grid-cols-[12rem_1fr]">
        <ProjectIndex items={projects.map((p) => ({ slug: p.slug, title: p.shortTitle, kind: p.kind }))} />
        <div className="space-y-8 md:space-y-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
