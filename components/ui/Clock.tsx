"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { useIsClient } from "@/lib/useIsClient";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: site.location.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

/** Live local time in Bhubaneswar. Renders a stable placeholder on the server. */
export function Clock({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`tabular-nums ${className}`}>
      <time suppressHydrationWarning>{now ?? "--:--:--"}</time>{" "}
      <span className="text-muted">
        {compact ? null : <span className="hidden sm:inline">{site.location.city}, </span>}
        {site.location.tzLabel}
      </span>
    </span>
  );
}

export function Year() {
  const client = useIsClient();
  return <>{client ? new Date().getFullYear() : ""}</>;
}
