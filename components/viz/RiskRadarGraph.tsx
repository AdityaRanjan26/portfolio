"use client";

import { useEffect, useState } from "react";
import { useOnScreen } from "@/components/motion/InView";
import { useReducedMotion } from "@/lib/motion";

/**
 * Illustrative mini knowledge graph: a weak signal appears on one entity and, tick by tick,
 * spreads along relationships until the pattern is clearly a risk. Not real data.
 */
const N = [
  { id: 0, x: 60, y: 60, l: "acct" },
  { id: 1, x: 150, y: 38, l: "txn" },
  { id: 2, x: 120, y: 120, l: "device" },
  { id: 3, x: 230, y: 84, l: "acct" },
  { id: 4, x: 210, y: 160, l: "ip" },
  { id: 5, x: 300, y: 40, l: "txn" },
  { id: 6, x: 320, y: 140, l: "acct" },
  { id: 7, x: 40, y: 160, l: "merchant" },
];
const E: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [3, 6], [4, 6], [0, 7], [2, 7],
];
// order in which the signal emerges (by tick)
const WAVE = [[3], [3, 2], [3, 2, 4, 6], [3, 2, 4, 6, 1, 5], [3, 2, 4, 6, 1, 5, 0]];
const TICKS = WAVE.length;

export function RiskRadarGraph() {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>();
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !onScreen) return;
    const id = setInterval(() => setTick((t) => (t + 1) % (TICKS + 2)), 1100);
    return () => clearInterval(id);
  }, [onScreen, reduced]);

  const t = reduced ? TICKS - 1 : Math.min(tick, TICKS - 1);
  const hot = new Set(WAVE[t]);
  const level = (t + 1) / TICKS; // 0.2 .. 1
  const stage = level < 0.45 ? "whisper" : level < 0.85 ? "building" : "fire";

  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between font-mono text-[0.65rem] tracking-wider text-muted uppercase">
        <span>knowledge graph / t+{t}</span>
        <span
          className={
            stage === "fire" ? "text-danger" : stage === "building" ? "text-warn" : "text-cyan"
          }
        >
          signal: {stage}
        </span>
      </div>
      <svg
        viewBox="0 0 360 200"
        className="w-full flex-1"
        role="img"
        aria-label="Illustration: a risk signal starts as a whisper on one account and spreads through related devices, IPs and transactions over time until it is flagged."
      >
        {E.map(([a, b]) => {
          const on = hot.has(a) && hot.has(b);
          return (
            <line
              key={`${a}-${b}`}
              x1={N[a].x}
              y1={N[a].y}
              x2={N[b].x}
              y2={N[b].y}
              stroke={on ? (stage === "fire" ? "var(--danger)" : "var(--warn)") : "var(--line-strong)"}
              strokeWidth={on ? 1.6 : 1}
              style={{ transition: "stroke .6s ease" }}
            />
          );
        })}
        {N.map((n) => {
          const on = hot.has(n.id);
          const origin = n.id === 3;
          return (
            <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
              {on ? (
                <circle
                  r={origin ? 10 + level * 14 : 9}
                  fill="none"
                  stroke={stage === "fire" ? "var(--danger)" : "var(--warn)"}
                  strokeOpacity={origin ? 0.5 : 0.35}
                  style={{ transition: "r .8s var(--ease-out-expo)" }}
                />
              ) : null}
              <circle
                r="5"
                fill={on ? (stage === "fire" ? "var(--danger)" : "var(--warn)") : "var(--panel-solid)"}
                stroke={on ? "transparent" : "var(--cyan)"}
                style={{ transition: "fill .6s ease" }}
              />
              <text y="18" textAnchor="middle" fontSize="8" fill="var(--muted)" fontFamily="var(--font-mono)">
                {n.l}
              </text>
            </g>
          );
        })}
      </svg>
      {/* risk meter over time */}
      <div className="mt-3">
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan via-warn to-danger transition-[width] duration-700"
            style={{ width: `${level * 100}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[0.6rem] text-muted uppercase">
          <span>whisper</span>
          <span>illustrative</span>
          <span>fire</span>
        </div>
      </div>
    </div>
  );
}
