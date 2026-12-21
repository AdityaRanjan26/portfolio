"use client";

import { useEffect, type DependencyList } from "react";

type G = typeof import("gsap").gsap;
type ST = typeof import("gsap/ScrollTrigger").ScrollTrigger;

let loader: Promise<{ gsap: G; ScrollTrigger: ST }> | null = null;

/** Lazy-load GSAP + ScrollTrigger once, shared by every island. */
export function loadGsap() {
  if (!loader)
    loader = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
  return loader;
}

/**
 * Run a GSAP setup inside a gsap.context so everything is reverted on unmount.
 * Skipped entirely when the user prefers reduced motion.
 */
export function useGsap(
  setup: (g: { gsap: G; ScrollTrigger: ST }) => void | (() => void),
  deps: DependencyList = [],
) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: ReturnType<G["context"]> | null = null;
    let extra: void | (() => void);
    let dead = false;
    loadGsap().then((g) => {
      if (dead) return;
      ctx = g.gsap.context(() => {
        extra = setup(g);
      });
    });
    return () => {
      dead = true;
      if (typeof extra === "function") extra();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
