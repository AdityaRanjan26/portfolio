"use client";

import { emit } from "@/lib/events";

export function PaletteButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => emit.palette(true)} aria-keyshortcuts="Control+K Meta+K">
      {children}
    </button>
  );
}
