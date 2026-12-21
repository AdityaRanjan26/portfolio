"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { ToastDetail } from "@/lib/events";

export function Toaster() {
  const [toast, setToast] = useState<(ToastDetail & { key: number }) | null>(null);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      const detail = (e as CustomEvent<ToastDetail>).detail;
      setToast({ ...detail, key: Date.now() });
      clearTimeout(t);
      t = setTimeout(() => setToast(null), 2600);
    };
    window.addEventListener("ar:toast", on);
    return () => {
      window.removeEventListener("ar:toast", on);
      clearTimeout(t);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
    >
      {toast ? (
        <div
          key={toast.key}
          className="panel flex items-center gap-2.5 rounded-full px-4 py-2.5 font-mono text-xs shadow-[var(--glow)] motion-safe:animate-[toast-in_.45s_var(--ease-out-expo)]"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-signal/15 text-signal">
            <Check className="h-3 w-3" aria-hidden />
          </span>
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}
