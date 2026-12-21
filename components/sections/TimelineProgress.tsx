"use client";

import { useRef } from "react";
import { useGsap } from "@/lib/gsap";

/** Vertical rail whose glowing fill is scrubbed by scroll; nodes light up as the fill passes. */
export function TimelineProgress({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useGsap(({ gsap, ScrollTrigger }) => {
    const el = root.current;
    if (!el || !fill.current) return;
    el.dataset.animated = "1";
    gsap.fromTo(
      fill.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 60%", scrub: 0.6 },
      },
    );
    el.querySelectorAll<HTMLElement>("[data-tl-item]").forEach((item) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 62%",
        onToggle: (self) => item.classList.toggle("lit", self.isActive || self.progress > 0),
        onLeaveBack: () => item.classList.remove("lit"),
      });
    });
  });

  return (
    <div ref={root} className="tl relative">
      <div aria-hidden className="absolute top-2 bottom-2 left-[10px] w-px bg-line md:left-[26px]" />
      <div
        ref={fill}
        aria-hidden
        className="absolute top-2 bottom-2 left-[10px] w-px origin-top bg-gradient-to-b from-signal via-cyan to-violet shadow-[0_0_12px_var(--cyan)] md:left-[26px]"
      />
      {children}
    </div>
  );
}
