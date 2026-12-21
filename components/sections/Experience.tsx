import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience, milestones } from "@/content/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TimelineProgress } from "./TimelineProgress";

const kindLabel = {
  now: "status",
  work: "experience",
  program: "program",
  competition: "competition",
  education: "education",
} as const;

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="container-x scroll-mt-20 py-20 md:py-32"
    >
      <SectionHeader
        id="experience-title"
        num="02"
        label="Experience"
        title={
          <>
            Training log. <span className="text-muted">Newest epoch first.</span>
          </>
        }
        kicker="One internship on real infrastructure, one summer school, and a hackathon run that ended in an interview room."
      />

      <TimelineProgress>
        <ol className="relative space-y-6 md:space-y-8">
          {milestones.map((m, i) => {
            const exp = m.experienceId ? experience.find((e) => e.id === m.experienceId) : undefined;
            return (
              <li
                key={m.id}
                data-tl-item
                className="group relative grid gap-3 pl-10 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-16"
                data-reveal
                style={{ "--rd": `${i * 60}ms` } as React.CSSProperties}
              >
                {/* node on the line */}
                <span
                  aria-hidden
                  className={`tl-node absolute top-1.5 left-[3px] grid h-[15px] w-[15px] place-items-center rounded-full border bg-bg md:left-[19px] ${
                    m.kind === "now" ? "border-signal" : "border-line-strong"
                  }`}
                >
                  <span
                    className={`h-[5px] w-[5px] rounded-full ${m.kind === "now" ? "bg-signal shadow-[0_0_10px_var(--signal)]" : "bg-muted"}`}
                  />
                </span>

                <div className="font-mono text-xs">
                  <p className={m.kind === "now" ? "text-signal" : "text-text"}>{m.when}</p>
                  <p className="hud-label mt-1">{kindLabel[m.kind]}</p>
                </div>

                {exp ? (
                  <article className="panel hud spotlight relative overflow-hidden rounded-lg p-5 md:p-7">
                    <span aria-hidden className="hud-c tl" />
                    <span aria-hidden className="hud-c br" />
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-medium tracking-tight md:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-muted">
                          {exp.org}
                          {exp.orgNote ? <span className="text-muted/80"> · {exp.orgNote}</span> : null}
                        </p>
                      </div>
                      <p className="flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] tracking-wider uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden />
                        {exp.status} · {exp.duration}
                      </p>
                    </div>
                    <p className="mt-5 max-w-3xl leading-relaxed text-text/90">{exp.summary}</p>
                    <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                      <ul className="space-y-2 font-mono text-[0.8rem] text-muted">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex gap-3">
                            <span className="text-cyan" aria-hidden>
                              →
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      <AirGapGlyph />
                    </div>
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech used">
                      {exp.tags.map((t) => (
                        <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[0.7rem] text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="sr-only">{exp.displayDates}</p>
                  </article>
                ) : (
                  <div className="pb-2">
                    <h3 className="font-display text-lg font-medium tracking-tight md:text-xl">{m.title}</h3>
                    <p className="mt-1 text-muted">{m.org}</p>
                    {m.detail ? <p className="mt-2 text-sm text-text/80">{m.detail}</p> : null}
                    {m.projectSlug ? (
                      <Link
                        href={`/projects/${m.projectSlug}`}
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-cyan hover:underline"
                      >
                        Read the case study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    ) : null}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </TimelineProgress>
    </section>
  );
}

/** Tiny diagram: everything inside the boundary, nothing crosses it. */
function AirGapGlyph() {
  return (
    <svg viewBox="0 0 220 80" className="h-20 w-56 text-muted" role="img" aria-label="Diagram: documents, retriever and local LLM inside a closed network boundary; no external API">
      <rect x="2" y="6" width="150" height="68" rx="6" fill="none" stroke="currentColor" strokeDasharray="3 3" opacity=".6" />
      <text x="10" y="20" fontSize="7" fill="currentColor" fontFamily="var(--font-mono)">INTERNAL NETWORK</text>
      {[
        [28, 48, "DOCS"],
        [76, 48, "RAG"],
        [124, 48, "LLM"],
      ].map(([x, y, l]) => (
        <g key={l as string}>
          <circle cx={x as number} cy={y as number} r="11" fill="var(--bg)" stroke="var(--cyan)" />
          <text x={x as number} y={(y as number) + 2.5} fontSize="6.5" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)">
            {l}
          </text>
        </g>
      ))}
      <path d="M39 48h26M87 48h26" stroke="var(--cyan)" />
      <path d="M39 48h26M87 48h26" stroke="var(--signal)" className="pulse-edge" strokeWidth="1.5" />
      <path d="M152 40h30" stroke="currentColor" strokeDasharray="2 3" />
      <path d="M176 34l12 12M188 34l-12 12" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="194" y="43" fontSize="7" fill="currentColor" fontFamily="var(--font-mono)">API</text>
    </svg>
  );
}
