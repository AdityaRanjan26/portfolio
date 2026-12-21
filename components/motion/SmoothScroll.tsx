"use client";

import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";
import { loadGsap } from "@/lib/gsap";

/**
 * Lenis smooth scroll, synced with GSAP ScrollTrigger.
 * Both are loaded lazily after first paint and skipped entirely for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        loadGsap(),
      ]);
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 }, autoRaf: false });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      cleanup = () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        setLenis(null);
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}
