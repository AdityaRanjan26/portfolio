import Link from "next/link";
import { ArrowDownRight, Command, FileText } from "lucide-react";
import { site } from "@/content/site";
import { NeuralField } from "./NeuralField";
import { DecodeText } from "./DecodeText";
import { TypedTerminal } from "./TypedTerminal";
import { HeroScrub } from "./HeroScrub";
import { PaletteButton } from "./PaletteButton";
import { Magnetic } from "@/components/ui/Magnetic";
import { Clock } from "@/components/ui/Clock";

const readouts = [
  { k: "CGPA", v: `${site.education.cgpa}/${site.education.cgpaScale}` },
  { k: "LNN dir. acc.", v: "58.77%" },
  { k: "IDEATHON '26", v: "Top 10 / 450+" },
  { k: "Wells Fargo '26", v: "Top 20" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      <NeuralField />

      <HeroScrub className="container-x relative flex flex-1 flex-col">
        {/* HUD top row */}
        <div className="hud-label mt-6 flex items-center justify-between gap-4 md:mt-10">
          <p className="flex items-center gap-3">
            <span className="text-cyan">00</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            <span>
              sys://portfolio <span className="hidden sm:inline">v3.0</span>
            </span>
          </p>
          <p className="hidden md:block">20.2961° N, 85.8245° E</p>
          <Clock className="font-mono normal-case" />
        </div>

        <div className="flex flex-1 flex-col justify-center py-12 md:py-16">
          <p className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-signal/30 bg-signal/[0.06] px-3 py-1.5 font-mono text-[0.7rem] tracking-wide text-signal">
            <span className="live-dot" aria-hidden />
            {site.status.label}
          </p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(2.9rem,12.5vw,11.5rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase"
          >
            <DecodeText text="Aditya" className="block" />
            <DecodeText text="Ranjan" className="text-gradient block pb-[0.06em]" delay={120} />
          </h1>

          <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-[minmax(0,34rem)_1fr] lg:items-end">
            <div className="space-y-5">
              <p className="text-pretty text-lg leading-relaxed text-text/90 md:text-xl">
                <span className="font-medium text-text">{site.title}.</span>{" "}
                <span className="text-muted">
                  3rd-year B.Tech CSE (AI/ML) at SOA University. I build RAG systems on local LLMs,
                  liquid neural networks for markets, and risk engines that flag trouble before it
                  lands.
                </span>
              </p>
              <div className="panel hud rounded-md px-4 py-3">
                <TypedTerminal />
                <span aria-hidden className="hud-c tl" />
                <span aria-hidden className="hud-c br" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Magnetic>
                <Link
                  href="#projects"
                  className="border-flow group flex h-12 items-center gap-2 rounded-md bg-panel-solid px-5 text-sm font-medium"
                >
                  View projects
                  <ArrowDownRight
                    className="h-4 w-4 text-cyan transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden
                  />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/resume"
                  target="_blank"
                  className="flex h-12 items-center gap-2 rounded-md border border-line-strong px-5 text-sm font-medium transition-colors hover:border-cyan/60"
                >
                  <FileText className="h-4 w-4" aria-hidden /> Resume
                  <span className="sr-only">(opens in a new tab)</span>
                </Link>
              </Magnetic>
              <PaletteButton className="flex h-12 items-center gap-2 rounded-md px-3 font-mono text-xs text-muted transition-colors hover:text-text">
                <Command className="h-3.5 w-3.5" aria-hidden /> K / Ctrl K to explore
                <span className="sr-only"> (opens the command palette)</span>
              </PaletteButton>
            </div>
          </div>
        </div>

        {/* HUD readouts */}
        <dl className="mb-8 grid grid-cols-2 border-t border-line pt-5 md:grid-cols-4">
          {readouts.map((r, i) => (
            <div key={r.k} className={`py-2 ${i % 2 ? "pl-4" : ""} md:pl-0 ${i ? "md:border-l md:border-line md:pl-5" : ""}`}>
              <dt className="hud-label">{r.k}</dt>
              <dd className="mt-1 font-mono text-base text-text tabular-nums md:text-lg">{r.v}</dd>
            </div>
          ))}
        </dl>
      </HeroScrub>
    </section>
  );
}
