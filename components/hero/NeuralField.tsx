"use client";

import { useEffect, useRef, useState } from "react";
import { deviceTier } from "@/lib/motion";

/**
 * Hero background. The static gradient underneath is always there (and is all that
 * renders for reduced motion, save-data, or very low-power devices). The WebGL field is
 * loaded after the page is idle, pauses off-screen and in background tabs, and caps DPR.
 */
export function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const tier = deviceTier();
    if (tier === "off") return;

    let disposed = false;
    let cleanup = () => {};

    const boot = async () => {
      const { createField } = await import("./neuralFieldGL");
      if (disposed) return;
      let field: ReturnType<typeof createField>;
      try {
        field = createField(canvas, {
          nodes: tier === "high" ? 150 : 70,
          dpr: Math.min(window.devicePixelRatio || 1, tier === "high" ? 1.75 : 1.25),
          paper: document.documentElement.dataset.theme === "paper",
          offsetX: window.innerWidth < 768 ? 0.3 : 0.55,
          spread: window.innerWidth < 768 ? 0.9 : 1,
        });
      } catch {
        return; // no WebGL: keep the static gradient
      }
      setReady(true);

      let inView = true;
      const sync = () => (inView && !document.hidden ? field.start() : field.stop());

      const io = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        sync();
      });
      io.observe(canvas);

      const onVis = () => sync();
      document.addEventListener("visibilitychange", onVis);

      const onMove = (e: PointerEvent) => {
        if (!inView) return;
        const r = canvas.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 2 - 1;
        const y = -(((e.clientY - r.top) / r.height) * 2 - 1);
        field.pointer(x, y, e.clientY < r.bottom);
      };
      const onLeave = () => field.pointer(10, 10, false);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);

      const ro = new ResizeObserver(() => field.resize());
      ro.observe(canvas.parentElement ?? canvas);

      const mo = new MutationObserver(() =>
        field.setPaper(document.documentElement.dataset.theme === "paper"),
      );
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      sync();
      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        mo.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        field.destroy();
      };
    };

    // Wait for load + idle so the field never competes with LCP.
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 2500 });
      else setTimeout(cb, 1200);
    };
    const start = () => idle(() => void boot());
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener("load", start);
      cleanup();
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]"
    >
      {/* static fallback: always rendered */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_72%_45%,rgb(139_92_246/0.22),transparent_70%),radial-gradient(45%_45%_at_88%_70%,rgb(76_201_240/0.16),transparent_70%)]" />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 !h-full !w-full transition-opacity duration-[1600ms] ${ready ? "opacity-60 md:opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
