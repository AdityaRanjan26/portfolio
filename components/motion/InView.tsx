"use client";

import { useEffect, useRef, useState } from "react";

/** Adds .in-view once the element scrolls into view (used for SVG draw-on effects). */
export function InView({
  children,
  className,
  as: Tag = "div",
  once = true,
  onChange,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "figure" | "section";
  once?: boolean;
  onChange?: (v: boolean) => void;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          onChange?.(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
          onChange?.(false);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, onChange]);
  return (
    <Tag ref={ref as never} className={`${className ?? ""} ${inView ? "in-view" : ""}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Hook version: is the element on screen right now? (for pausing loops) */
export function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}
