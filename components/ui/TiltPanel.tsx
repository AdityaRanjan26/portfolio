"use client";

import { useEffect, useRef } from "react";

/** Spotlight follows the pointer; optional subtle 3D tilt. Fine pointers only. */
export function TiltPanel({
  children,
  className = "",
  tilt = 4,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: number;
  as?: "div" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        if (!reduce && tilt)
          el.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * tilt}deg) rotateY(${(px - 0.5) * tilt}deg)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [tilt]);
  return (
    <Tag
      ref={ref as never}
      className={`spotlight transition-transform duration-500 ease-[var(--ease-out-expo)] will-change-transform ${className}`}
    >
      {children}
    </Tag>
  );
}
