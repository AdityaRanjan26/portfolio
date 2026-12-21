"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&<>/\\=+*";

/**
 * Scramble/decode reveal. Layout never changes: the real glyph keeps its box and the
 * scrambled glyph is painted on top via ::after (see .dc rules in globals.css).
 * Screen readers get the plain text; reduced motion gets no effect.
 */
export function DecodeText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(root.querySelectorAll<HTMLSpanElement>(".dc"));
    const bootDelay = document.documentElement.dataset.boot === "1" ? 1000 : 0;
    const total = 900;
    let raf = 0;
    let start = 0;
    const timer = setTimeout(() => {
      chars.forEach((c) => c.textContent?.trim() && c.setAttribute("data-s", "#"));
      const step = (now: number) => {
        if (!start) start = now;
        const t = now - start;
        let done = true;
        chars.forEach((c, i) => {
          if (!c.hasAttribute("data-s")) return;
          const at = (i / chars.length) * total * 0.75 + 180;
          if (t >= at) c.removeAttribute("data-s");
          else {
            done = false;
            if (Math.random() < 0.45) c.setAttribute("data-s", GLYPHS[(Math.random() * GLYPHS.length) | 0]);
          }
        });
        if (!done) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay + bootDelay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      chars.forEach((c) => c.removeAttribute("data-s"));
    };
  }, [delay]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden>
        {Array.from(text).map((ch, i) => (
          <span key={i} className="dc">
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
