"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { setLenis } from "@/lib/scroll";
import { loadGsap } from "@/lib/gsap";

/**
 * Lenis smooth scroll, synced with GSAP ScrollTrigger.
 * Both are loaded lazily after first paint and skipped entirely for reduced motion.
 * Also runs the lightweight [data-reveal] observer (no GSAP needed for simple reveals).
 */
export function SmoothScroll() {
  const pathname = usePathname();

  // Reveal-on-scroll (re-run per route).
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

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
