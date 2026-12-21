"use client";

import { useRef } from "react";

/** Badge card with a holographic sheen that follows the pointer. */
export function HoloCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--hx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--hy", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
      className={`holo panel relative flex flex-col overflow-hidden rounded-lg p-5 transition-[border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-line-strong ${className}`}
    >
      {children}
    </div>
  );
}
