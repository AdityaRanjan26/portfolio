"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(query).matches;

function subscribe(cb: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => false);

/**
 * True when WebGL would be rendered on the CPU (SwiftShader, llvmpipe, etc.): no GPU,
 * so a continuous shader animation would cost real main-thread time. Debug override:
 * localStorage "ar-force-gl" = "1".
 */
function softwareGL() {
  try {
    if (localStorage.getItem("ar-force-gl") === "1") return false;
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    if (!gl) return true;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch {
    return true;
  }
}

/** Coarse device check used to decide how much WebGL to run. */
export function deviceTier(): "off" | "low" | "high" {
  if (typeof window === "undefined") return "off";
  if (prefersReducedMotion()) return "off";
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return "off";
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 4;
  if (cores <= 2 || mem <= 1) return "off";
  if (softwareGL()) return "off";
  const small = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
  return small || cores <= 4 ? "low" : "high";
}
