"use client";

import { useEffect } from "react";

/** Any key, click or scroll skips the boot overlay. */
export function BootSkip() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.boot !== "1") return;
    const skip = () => {
      delete root.dataset.boot;
      off();
    };
    const t = setTimeout(skip, 1300);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("keydown", skip, opts);
    window.addEventListener("pointerdown", skip, opts);
    window.addEventListener("wheel", skip, opts);
    window.addEventListener("touchstart", skip, opts);
    function off() {
      clearTimeout(t);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    }
    return off;
  }, []);
  return (
    <p className="absolute right-6 bottom-6 font-mono text-[0.625rem] tracking-[0.2em] text-muted uppercase md:right-12 md:bottom-12">
      press any key to skip
    </p>
  );
}
