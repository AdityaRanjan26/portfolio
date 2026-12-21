"use client";

import { emit } from "@/lib/events";

export function PaletteButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => emit.palette(true)} aria-label="Open command palette (Control or Command plus K)">
      {children}
    </button>
  );
}
