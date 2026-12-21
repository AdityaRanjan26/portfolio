import Link from "next/link";
import { site } from "@/content/site";
import { Clock, Year } from "./Clock";
import { CopyPhoneButton } from "./ContactActions";
import { GitHubIcon, LinkedInIcon, Mark } from "./BrandIcons";

export function Footer() {
  const link = "flex items-center gap-2 text-muted transition-colors hover:text-text";
  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="container-x grid gap-8 py-10 font-mono text-xs md:grid-cols-[1fr_auto_auto] md:items-center">
        <div className="flex items-center gap-3">
          <Mark className="h-6 w-6" />
          <p className="text-muted">
            © <Year /> {site.name}. Designed and built by {site.name}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={link}>
            <GitHubIcon className="h-3.5 w-3.5" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/resume" target="_blank" className={link}>
            Resume<span className="sr-only"> (opens in a new tab)</span>
          </Link>
          <CopyPhoneButton className={link} />
        </div>
        <div className="flex flex-col gap-1.5 md:items-end">
          <Clock />
          <p className="flex items-center gap-2 text-muted">
            <span className="live-dot !h-1.5 !w-1.5" aria-hidden />
            system status: all systems nominal
          </p>
        </div>
      </div>
    </footer>
  );
}
