import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ArchDiagram, PipelineList } from "@/components/viz/ArchDiagram";
import { ProjectVisual } from "@/components/viz/ProjectVisual";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { TiltPanel } from "@/components/ui/TiltPanel";
import { HudCorners } from "@/components/ui/Hud";

export function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const compact = !p.caseStudy;
  const titleId = `project-${p.slug}-title`;

  return (
    <article
      id={`project-${p.slug}`}
      data-project-card={index}
      aria-labelledby={titleId}
      className="panel relative scroll-mt-24 overflow-hidden rounded-xl"
      data-reveal
    >
      {/* meta bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-5 py-3 font-mono text-[0.68rem] tracking-wider text-muted uppercase md:px-7">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-cyan">03.{num}</span>
          <span aria-hidden>/</span>
          <span>{p.kind}</span>
          {p.event ? (
            <>
              <span aria-hidden>·</span>
              <span className="normal-case">{p.event}</span>
            </>
          ) : null}
          <span aria-hidden>·</span>
          <span className="normal-case">{p.date}</span>
        </p>
        {p.recognition && !compact ? (
          <p className="flex items-center gap-2 text-signal normal-case">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            {p.recognition}
          </p>
        ) : null}
      </div>

      <div className={`grid gap-8 p-5 md:p-7 ${compact ? "lg:grid-cols-[1fr_18rem]" : "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10"}`}>
        <div className="flex min-w-0 flex-col">
          <h3
            id={titleId}
            className={`font-display font-medium tracking-[-0.02em] ${compact ? "text-2xl md:text-3xl" : "text-3xl md:text-[2.6rem] md:leading-[1.05]"}`}
          >
            {p.caseStudy ? (
              <Link href={`/projects/${p.slug}`} className="group inline-flex items-baseline gap-3 rounded-md hover:text-cyan">
                {p.title}
                <ArrowRight
                  className="h-5 w-5 shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden
                />
              </Link>
            ) : (
              p.title
            )}
          </h3>
          {p.tagline ? (
            <p className="mt-3 font-mono text-sm text-violet-text">&ldquo;{p.tagline}&rdquo;</p>
          ) : null}
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-text/85">{p.oneLiner}</p>

          <dl className={`mt-6 grid gap-x-6 gap-y-4 ${p.metrics.length > 2 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
            {p.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse border-l border-line pl-3">
                <dt className="mt-1 font-mono text-[0.65rem] leading-snug tracking-wide text-muted uppercase">{m.label}</dt>
                <dd className="font-display text-xl font-medium tracking-tight tabular-nums md:text-2xl">{m.value}</dd>
              </div>
            ))}
          </dl>

          {!compact ? (
            <div className="mt-7">
              <p className="hud-label mb-2">architecture</p>
              <div className="hidden sm:block">
                <ArchDiagram project={p} />
              </div>
              <PipelineList project={p} className="sm:hidden" />
            </div>
          ) : null}

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech and methods">
            {p.tags.map((t) => (
              <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[0.7rem] text-muted">
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-muted">
            <span className="text-text">My part:</span> {p.role}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2 lg:mt-auto lg:pt-6">
            {p.caseStudy ? (
              <Link
                href={`/projects/${p.slug}`}
                className="flex h-9 items-center gap-2 rounded-md bg-text px-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                Read case study <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                <span className="sr-only">: {p.title}</span>
              </Link>
            ) : null}
            <ProjectLinks links={p.links} />
          </div>
        </div>

        <TiltPanel
          tilt={p.visual === "avaran" ? 0 : 3}
          className="hud relative min-h-[18rem] rounded-lg border border-line bg-bg-2/70 p-4 md:p-5"
        >
          <HudCorners />
          <ProjectVisual visual={p.visual} />
        </TiltPanel>
      </div>
    </article>
  );
}
