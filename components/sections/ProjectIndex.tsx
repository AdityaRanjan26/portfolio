"use client";

import { useState } from "react";
import { useGsap } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";

/** Sticky index beside the project stack; the active row follows scroll. */
export function ProjectIndex({ items }: { items: { slug: string; title: string; kind: string }[] }) {
  const [active, setActive] = useState(0);

  useGsap(({ ScrollTrigger }) => {
    document.querySelectorAll<HTMLElement>("[data-project-card]").forEach((card) => {
      const i = Number(card.dataset.projectCard);
      ScrollTrigger.create({
        trigger: card,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(i),
      });
    });
  });

  return (
    <nav aria-label="Projects index" className="sticky top-28 hidden xl:block">
      <p className="hud-label mb-4 font-mono tabular-nums">
        <span className="text-text">{String(active + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
      </p>
      <ol className="space-y-1 border-l border-line">
        {items.map((it, i) => (
          <li key={it.slug}>
            <a
              href={`#project-${it.slug}`}
              onClick={(e) => {
                if (scrollToId(`project-${it.slug}`)) e.preventDefault();
              }}
              aria-current={active === i ? "true" : undefined}
              className={`relative -ml-px block border-l py-2 pl-4 text-sm transition-colors ${
                active === i ? "border-cyan text-text" : "border-transparent text-muted hover:text-text"
              }`}
            >
              <span className="block font-mono text-[0.6rem] tracking-wider text-muted uppercase">{it.kind}</span>
              {it.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
