import { ArrowUpRight, BookOpen } from "lucide-react";
import type { ProjectLinks as Links } from "@/content/projects";
import { GitHubIcon } from "./BrandIcons";

/** Renders only links that have a real URL. */
export function ProjectLinks({ links, className = "" }: { links: Links; className?: string }) {
  const items = [
    links.github && { href: links.github, label: "GitHub", icon: <GitHubIcon className="h-3.5 w-3.5" /> },
    links.live && { href: links.live, label: "Live demo", icon: <ArrowUpRight className="h-3.5 w-3.5" aria-hidden /> },
    links.writeup && { href: links.writeup, label: "Write-up", icon: <BookOpen className="h-3.5 w-3.5" aria-hidden /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];
  if (!items.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center gap-2 rounded-md border border-line px-3 text-sm transition-colors hover:border-cyan/60"
          >
            {i.icon}
            {i.label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
