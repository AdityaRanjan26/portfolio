import Image from "next/image";
import { site } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HudCorners } from "@/components/ui/Hud";

type Row = { k: string; v: React.ReactNode };

const rows: Row[] = [
  {
    k: "Architecture",
    v: "Python-first ML engineer with a frontend head. Equal parts PyTorch, retrieval pipelines and shipping UIs people can actually use.",
  },
  {
    k: "Training data",
    v: (
      <ul className="space-y-1.5">
        <li>
          {site.education.degree}, {site.education.school}, {site.education.city}.{" "}
          {site.education.year}, CGPA {site.education.cgpa}/{site.education.cgpaScale}.
        </li>
        <li>ML Intern, Central Coalfields Limited (Coal India PSU). 6 weeks, completed.</li>
        <li>Amazon ML Summer School 2026, completed. IBM, Apna College Prime AIML.</li>
        <li>
          Wells Fargo Code&quot;IT&quot;On (Top 20), SOA IDEATHON (Top 10 of 450+), HackEnigma@ITER (Top
          50), HackOdisha 5.0.
        </li>
      </ul>
    ),
  },
  {
    k: "Capabilities",
    v: (
      <ul className="flex flex-wrap gap-1.5">
        {[
          "RAG on local LLMs",
          "Air-gapped deployment",
          "Liquid neural networks",
          "Time-series forecasting",
          "Knowledge graphs",
          "Risk scoring",
          "Next.js frontends",
        ].map((c) => (
          <li key={c} className="rounded border border-line px-2 py-0.5 font-mono text-[0.7rem] text-text/90">
            {c}
          </li>
        ))}
      </ul>
    ),
  },
  {
    k: "Limitations",
    v: (
      <ul className="space-y-1.5">
        <li>Still a student: real-world production time is one 6-week internship plus hackathons, not years.</li>
        <li>Overfits to interesting problems. Known to lose track of time near a good dataset.</li>
        <li>Inference available in English and Hindi only.</li>
      </ul>
    ),
  },
  {
    k: "Intended use",
    v: (
      <>
        <span className="text-signal">AI/ML internships</span>: ML, NLP, LLM pipelines, applied AI.
        Best results on teams with hard, applied problems and honest feedback loops.
      </>
    ),
  },
  { k: "Origin", v: `${site.location.from}, India. Currently in ${site.location.city}, ${site.location.region}.` },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-x scroll-mt-20 py-20 md:py-32">
      <SectionHeader
        id="about-title"
        num="01"
        label="About"
        title={
          <>
            Model card: <span className="text-gradient">Aditya Ranjan v3.0</span>
          </>
        }
        kicker="Every good model ships with documentation. Here is mine, including the limitations."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-10">
        {/* Portrait panel */}
        <figure className="hud panel relative self-start overflow-hidden rounded-lg p-3" data-reveal>
          <HudCorners />
          <div className="relative aspect-[4/5] overflow-hidden rounded-md">
            <Image
              src="/aditya-ranjan.jpg"
              alt="Portrait of Aditya Ranjan wearing glasses, a blue shirt and a grey blazer"
              fill
              sizes="(min-width: 1024px) 22rem, (min-width: 640px) 60vw, 90vw"
              className="object-cover object-[50%_20%] grayscale-[35%] contrast-[1.05]"
            />
            {/* scanlines + tint */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_3px,rgb(5_6_10/0.18)_3px_4px)] mix-blend-multiply"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-violet/10" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-1/3 animate-[scan_5s_linear_infinite] bg-gradient-to-b from-transparent via-cyan/10 to-transparent" />
            <figcaption className="absolute inset-x-3 bottom-3 flex items-end justify-between font-mono text-[0.65rem] tracking-wider text-text/90 uppercase">
              <span>
                subject: aditya ranjan
                <br />
                <span className="text-muted">ranchi → bhubaneswar</span>
              </span>
              <span className="flex items-center gap-1.5 text-signal">
                <span className="live-dot !h-1.5 !w-1.5" aria-hidden /> online
              </span>
            </figcaption>
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2 font-mono text-[0.65rem] uppercase">
            {[
              ["params", "1 human"],
              ["cgpa", `${site.education.cgpa}`],
              ["year", "3rd"],
            ].map(([k, v]) => (
              <div key={k} className="rounded border border-line px-2 py-1.5">
                <dt className="text-muted">{k}</dt>
                <dd className="mt-0.5 text-sm text-text normal-case">{v}</dd>
              </div>
            ))}
          </dl>
        </figure>

        {/* Card */}
        <div className="panel overflow-hidden rounded-lg" data-reveal style={{ "--rd": "120ms" } as React.CSSProperties}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5 font-mono text-xs">
            <p className="flex items-center gap-2">
              <span className="text-muted">model /</span>
              <span className="text-text">aditya-ranjan</span>
              <span className="rounded bg-cyan/10 px-1.5 py-0.5 text-[0.65rem] text-cyan">v3.0</span>
            </p>
            <p className="flex flex-wrap gap-1.5 text-[0.65rem] uppercase">
              {["ml-engineer", "nlp", "llm", "en / hi"].map((t) => (
                <span key={t} className="rounded border border-line px-1.5 py-0.5 text-muted">
                  {t}
                </span>
              ))}
            </p>
          </div>
          <dl className="divide-y divide-line">
            {rows.map((r) => (
              <div key={r.k} className="grid gap-2 px-5 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="hud-label pt-0.5">{r.k}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-text/90">{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg-2/60 px-5 py-3 font-mono text-[0.7rem] text-muted">
            <span>license: open to collaboration</span>
            <span>last updated: Dec 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
