"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Command, FileText } from "lucide-react";
import { sections } from "@/lib/sections";
import { emit } from "@/lib/events";
import { scrollToId } from "@/lib/scroll";
import { Mark } from "./BrandIcons";
import { ThemeToggle } from "./ThemeToggle";
import { Magnetic } from "./Magnetic";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [onHome]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "border-b border-line bg-bg/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md"
          aria-label="Aditya Ranjan, home"
        >
          <Mark className="h-7 w-7 transition-transform duration-500 group-hover:rotate-[120deg]" />
          <span className="hidden font-display text-[0.8rem] font-medium tracking-[0.06em] whitespace-nowrap uppercase min-[420px]:inline">
            Aditya Ranjan
          </span>
        </Link>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {sections.map((s) => {
            const isActive = onHome && active === s.id;
            return (
              <li key={s.id}>
                <Link
                  href={onHome ? `#${s.id}` : `/#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    if (onHome && scrollToId(s.id)) e.preventDefault();
                  }}
                  className={`group relative flex items-baseline gap-1.5 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                    isActive ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  <span
                    className={`font-mono text-[0.625rem] ${isActive ? "text-cyan" : "text-muted/70"}`}
                  >
                    {s.num}
                  </span>
                  {s.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-2.5 -bottom-px h-px origin-left bg-[image:var(--grad)] transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-4">
          <button
            type="button"
            onClick={() => emit.palette(true)}
            className="flex h-9 items-center gap-2 rounded-md border border-line px-2.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-text"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <span className="sr-only">Command palette</span>
            <Command className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden sm:inline">K</span>
            <span className="sm:hidden">Menu</span>
          </button>
          <ThemeToggle />
          <Magnetic>
            <Link
              href="/resume"
              target="_blank"
              className="flex h-9 items-center gap-2 rounded-md bg-text px-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden />
              Resume
              <span className="sr-only">(opens in a new tab)</span>
            </Link>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
