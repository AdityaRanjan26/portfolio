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
  const small = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
  return small || cores <= 4 ? "low" : "high";
}
