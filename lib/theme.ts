"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "paper";

const read = (): Theme =>
  document.documentElement.dataset.theme === "paper" ? "paper" : "dark";

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("ar-theme", t);
  } catch {}
}

export const toggleTheme = () => setTheme(read() === "paper" ? "dark" : "paper");

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export const useTheme = () => useSyncExternalStore(subscribe, read, () => "dark" as Theme);
