"use client";

import { useRef } from "react";
import { useGsap } from "@/lib/gsap";

/** Hero content drifts up and fades as you scroll past it (scrubbed). */
export function HeroScrub({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(({ gsap }) => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      yPercent: -12,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top top+=64", end: "bottom top", scrub: true },
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
