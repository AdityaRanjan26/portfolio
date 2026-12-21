import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { caseStudies, getProject } from "@/content/projects";
import { ArchDiagram, PipelineList } from "@/components/viz/ArchDiagram";
import { ProjectVisual } from "@/components/viz/ProjectVisual";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { HudCorners } from "@/components/ui/Hud";
import { DecodeText } from "@/components/hero/DecodeText";

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.caseStudy) return {};
  const description = `${p.oneLiner}${p.recognition ? ` ${p.recognition}.` : ""} Case study by Aditya Ranjan.`;
  return {
    title: `${p.title}: case study`,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} | Aditya Ranjan`, description, url: `/projects/${p.slug}`, type: "article" },
    twitter: { title: `${p.title} | Aditya Ranjan`, description },
  };
}

function Block({ num, label, children }: { num: string; label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[12rem_1fr] md:gap-10 md:py-14" data-reveal>
      <h2 className="hud-label flex items-center gap-3 pt-1">
        <span className="text-cyan">{num}</span>
        <span aria-hidden className="h-px w-6 bg-line-strong" />
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<CaseSkeleton />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

function CaseSkeleton() {
  return (
    <div className="container-x pt-28 md:pt-36" aria-busy="true">
      <p className="hud-label">loading case study…</p>
      <div className="mt-10 h-24 w-2/3 animate-pulse rounded-lg bg-line/60" />
      <div className="mt-6 h-6 w-1/2 animate-pulse rounded bg-line/60" />
    </div>
  );
}

async function CaseStudy({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.caseStudy) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === p.slug);
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <article className="container-x pt-28 pb-10 md:pt-36">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All projects
      </Link>

      <header className="mt-10 md:mt-14">
        <p className="hud-label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-cyan">case study {String(idx + 1).padStart(2, "0")}</span>
          <span aria-hidden>/</span>
          <span>{p.kind}</span>
          {p.team ? (
            <>
              <span aria-hidden>·</span>
              <span className="normal-case">{p.team}</span>
            </>
          ) : null}
          {p.event ? (
            <>
              <span aria-hidden>·</span>
              <span className="normal-case">{p.event}</span>
            </>
          ) : null}
          <span aria-hidden>·</span>
          <span className="normal-case">{p.date}</span>
        </p>
        <h1 className="mt-6 font-display text-[clamp(2.4rem,8vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
          <DecodeText text={p.title} />
        </h1>
        {p.tagline ? <p className="mt-5 font-mono text-violet-text md:text-lg">&ldquo;{p.tagline}&rdquo;</p> : null}
        <p className="mt-6 max-w-3xl text-pretty text-lg text-text/85 md:text-xl">{p.oneLiner}</p>
        {p.recognition ? (
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/[0.06] px-3 py-1.5 font-mono text-xs text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            {p.recognition}
          </p>
        ) : null}
        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="mt-1 font-mono text-[0.68rem] tracking-wide text-muted uppercase">{m.label}</dt>
              <dd className="font-display text-2xl font-medium tracking-tight md:text-3xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-12">
        <Block num="01" label="Problem">
          <p className="max-w-3xl text-lg leading-relaxed text-text/90">{p.problem}</p>
        </Block>

        <Block num="02" label="Approach">
          <ol className="max-w-3xl space-y-4">
            {p.approach.map((a, i) => (
              <li key={a} className="flex gap-4 leading-relaxed">
                <span className="font-mono text-xs text-cyan tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-text/90">{a}</span>
              </li>
            ))}
          </ol>
        </Block>

        <Block num="03" label="Architecture">
          <div className="panel hud rounded-lg p-4 md:p-8">
            <HudCorners />
            <div className="hidden sm:block">
              <ArchDiagram project={p} size="lg" />
            </div>
            <PipelineList project={p} className="sm:hidden" />
          </div>
        </Block>

        <Block num="04" label="Results">
          <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,26rem)]">
            <ul className="space-y-3">
              {p.results.map((r) => (
                <li key={r} className="flex gap-3 text-lg leading-relaxed">
                  <span className="text-signal" aria-hidden>
                    ✓
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <div className="hud relative min-h-[20rem] rounded-lg border border-line bg-bg-2/70 p-5">
              <HudCorners />
              <ProjectVisual visual={p.visual} />
            </div>
          </div>
        </Block>

        <Block num="05" label="My role">
          <p className="max-w-3xl text-lg leading-relaxed text-text/90">{p.role}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech and methods">
            {p.tags.map((t) => (
              <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[0.7rem] text-muted">
                {t}
              </li>
            ))}
          </ul>
          <ProjectLinks links={p.links} className="mt-8" />
        </Block>
      </div>

      <nav aria-label="More case studies" className="mt-6 grid gap-3 border-t border-line pt-10 sm:grid-cols-2">
        {[
          { p: prev, label: "Previous", icon: <ArrowLeft className="h-4 w-4" aria-hidden /> },
          { p: next, label: "Next", icon: <ArrowRight className="h-4 w-4" aria-hidden /> },
        ].map(({ p: o, label, icon }) => (
          <Link
            key={label}
            href={`/projects/${o.slug}`}
            className={`panel group rounded-lg p-5 transition-colors hover:border-line-strong ${label === "Next" ? "sm:text-right" : ""}`}
          >
            <span className={`hud-label flex items-center gap-2 ${label === "Next" ? "sm:justify-end" : ""}`}>
              {label === "Previous" ? icon : null}
              {label}
              {label === "Next" ? icon : null}
            </span>
            <span className="mt-2 block font-display text-xl font-medium group-hover:text-cyan">{o.title}</span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
