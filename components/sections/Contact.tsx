import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CopyEmailButton, EmailLink, EmailText } from "@/components/ui/ContactActions";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Magnetic } from "@/components/ui/Magnetic";
import { HudCorners } from "@/components/ui/Hud";
import { MailForm } from "./MailForm";

export function Contact({ hasResume }: { hasResume: boolean }) {
  const social =
    "group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-cyan";
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x scroll-mt-20 pt-20 md:pt-32">
      <SectionHeader
        id="contact-title"
        num="06"
        label="Contact"
        title={
          <span className="block text-[clamp(2.25rem,7vw,6rem)] leading-[0.95] tracking-[-0.035em]">
            Have a hard problem?
            <br />
            <span className="text-gradient">Let&rsquo;s train on it.</span>
          </span>
        }
        kicker={`${site.status.label}: ${site.status.detail}. I reply fast.`}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div data-reveal>
          <div className="hud panel rounded-lg p-5 md:p-6">
            <HudCorners />
            <p className="hud-label">email</p>
            <p className="mt-2 font-mono text-[0.95rem] break-all sm:font-display sm:text-xl md:text-2xl">
              <EmailText />
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Magnetic>
                <CopyEmailButton className="border-flow flex h-11 items-center gap-2 rounded-md bg-panel-solid px-4 text-sm font-medium" />
              </Magnetic>
              <EmailLink
                subject="Hello Aditya Ranjan"
                className="flex h-11 items-center gap-2 rounded-md border border-line-strong px-4 text-sm transition-colors hover:border-cyan/60"
              />
              <Link
                href="/resume"
                target="_blank"
                className="flex h-11 items-center gap-2 rounded-md border border-line-strong px-4 text-sm transition-colors hover:border-cyan/60"
              >
                <FileText className="h-4 w-4" aria-hidden /> Resume
                <span className="sr-only">(opens in a new tab)</span>
              </Link>
              {hasResume ? (
                <a
                  href={site.resumePath}
                  download="Aditya-Ranjan-Resume.pdf"
                  className="flex h-11 items-center gap-2 rounded-md px-3 font-mono text-xs text-muted transition-colors hover:text-text"
                >
                  Download PDF
                </a>
              ) : null}
            </div>
          </div>

          <ul className="mt-8">
            <li>
              <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className={social}>
                <span className="flex items-center gap-3">
                  <LinkedInIcon className="h-5 w-5" />
                  <span className="text-lg">LinkedIn</span>
                </span>
                <span className="flex items-center gap-2 font-mono text-xs text-muted">
                  aditya-ranjan-b541ba380
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={social}>
                <span className="flex items-center gap-3">
                  <GitHubIcon className="h-5 w-5" />
                  <span className="text-lg">GitHub</span>
                </span>
                <span className="flex items-center gap-2 font-mono text-xs text-muted">
                  AdityaRanjan26
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div data-reveal style={{ "--rd": "120ms" } as React.CSSProperties}>
          <MailForm />
        </div>
      </div>
    </section>
  );
}
