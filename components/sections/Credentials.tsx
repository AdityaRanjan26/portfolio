import Link from "next/link";
import { Award as AwardIcon, BadgeCheck, GraduationCap, Trophy } from "lucide-react";
import { awards } from "@/content/awards";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HoloCard } from "./HoloCard";

const icon = {
  Competition: Trophy,
  Program: GraduationCap,
  Certification: BadgeCheck,
} as const;

export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="container-x scroll-mt-20 py-20 md:py-32">
      <SectionHeader
        id="credentials-title"
        num="05"
        label="Credentials"
        title={
          <>
            Benchmarks <span className="text-muted">&amp; certifications.</span>
          </>
        }
      />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {awards.map((a, i) => {
          const Icon = icon[a.kind] ?? AwardIcon;
          const wide = i < 2; // the two strongest results get more room
          const span = wide || i >= 5 ? "lg:col-span-3" : "lg:col-span-2";
          return (
            <li
              key={a.title}
              className={span}
              data-reveal
              style={{ "--rd": `${(i % 3) * 70}ms` } as React.CSSProperties}
            >
              <HoloCard className={`h-full ${wide ? "sm:min-h-[13rem]" : "sm:min-h-[11rem]"}`}>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-9 w-9 place-items-center rounded-md border border-line text-cyan">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-wider text-muted uppercase">{a.kind} · {a.date}</span>
                </div>
                <div className="mt-auto pt-6">
                  {a.highlight ? (
                    <p className={`font-display font-medium tracking-tight ${wide ? "text-3xl md:text-4xl" : "text-xl"} ${a.highlight === "Completed" ? "text-signal" : "text-gradient"}`}>
                      {a.highlight}
                    </p>
                  ) : null}
                  <h3 className="mt-2 font-medium">{a.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">
                    {a.issuer}
                    {a.note ? <> · {a.note}</> : null}
                  </p>
                  {a.project && ["temporal-risk-radar", "avaran"].includes(a.project) ? (
                    <Link href={`/projects/${a.project}`} className="relative z-10 mt-3 inline-block font-mono text-xs text-cyan hover:underline">
                      View project →
                    </Link>
                  ) : null}
                </div>
              </HoloCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
