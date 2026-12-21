"use client";

import { useMemo, useState } from "react";
import { skillGroups, skills, tierOf, type SkillGroupId } from "@/content/skills";

export type WorkNode = { id: string; label: string };

const W = 1000;
const ROW = 31;
const GAP = 30;

// Two columns: AI/ML + Languages on the left, Build + Tools on the right. Work in the middle.
const columns: { x: number; side: "left" | "right"; groups: SkillGroupId[] }[] = [
  { x: 300, side: "left", groups: ["aiml", "languages"] },
  { x: 700, side: "right", groups: ["build", "tools"] },
];

const groupColor: Record<SkillGroupId, string> = {
  aiml: "var(--cyan)",
  languages: "var(--violet)",
  build: "var(--violet)",
  tools: "var(--muted)",
};

/**
 * Skill constellation: skills cluster by area, work sits in the middle, and edges show
 * where each skill was actually used. Hover or focus a skill (graph or list) to light up
 * related work, or a project to light up its skills. The list below carries the same info
 * as text, so nothing is hover-only.
 */
export function SkillGraph({ work }: { work: WorkNode[] }) {
  const [active, setActive] = useState<string | null>(null);

  const { layout, labels, H } = useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    const labels: { x: number; y: number; text: string; side: "left" | "right"; color: string }[] = [];
    let maxY = 0;
    for (const col of columns) {
      let y = 40;
      for (const gid of col.groups) {
        const g = skillGroups.find((x) => x.id === gid)!;
        labels.push({ x: col.x, y, text: g.label.toUpperCase(), side: col.side, color: groupColor[gid] });
        y += 26;
        for (const s of skills.filter((k) => k.group === gid)) {
          pos[s.name] = { x: col.x, y };
          y += ROW;
        }
        y += GAP - ROW + 12;
      }
      maxY = Math.max(maxY, y);
    }
    const H = maxY + 10;
    work.forEach((w, i) => {
      pos[`w:${w.id}`] = { x: W / 2, y: 90 + (i * (H - 180)) / Math.max(work.length - 1, 1) };
    });
    return { layout: pos, labels, H };
  }, [work]);

  const related = useMemo(() => {
    if (!active) return null;
    const set = new Set<string>([active]);
    if (active.startsWith("w:")) {
      const id = active.slice(2);
      skills.filter((s) => s.usedIn?.includes(id)).forEach((s) => set.add(s.name));
    } else {
      skills.find((s) => s.name === active)?.usedIn?.forEach((u) => set.add(`w:${u}`));
    }
    return set;
  }, [active]);

  const dim = (key: string) => (related ? (related.has(key) ? 1 : 0.18) : 1);

  const workLabel = (id: string) => work.find((w) => w.id === id)?.label ?? id;

  return (
    <div>
      <div className="mx-auto hidden max-w-5xl md:block" aria-hidden>
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none">
          {/* edges */}
          {skills.flatMap((s) =>
            (s.usedIn ?? []).map((u) => {
              const a = layout[s.name];
              const b = layout[`w:${u}`];
              if (!a || !b) return null;
              const on = related ? related.has(s.name) && related.has(`w:${u}`) : false;
              const mx = (a.x + b.x) / 2;
              return (
                <path
                  key={`${s.name}-${u}`}
                  d={`M${a.x} ${a.y} C${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`}
                  fill="none"
                  stroke={on ? "var(--cyan)" : "var(--line-strong)"}
                  strokeWidth={on ? 1.6 : 1}
                  opacity={related && !on ? 0.12 : on ? 1 : 0.7}
                  style={{ transition: "opacity .3s, stroke .3s" }}
                />
              );
            }),
          )}
          {/* work nodes */}
          {work.map((w) => {
            const p = layout[`w:${w.id}`];
            const key = `w:${w.id}`;
            const on = related?.has(key);
            const wd = w.label.length * 7.2 + 28;
            return (
              <g
                key={w.id}
                transform={`translate(${p.x} ${p.y})`}
                opacity={dim(key)}
                style={{ transition: "opacity .3s" }}
                onPointerEnter={() => setActive(key)}
                onPointerLeave={() => setActive(null)}
                className="cursor-default"
              >
                <rect
                  x={-wd / 2}
                  y={-15}
                  width={wd}
                  height={30}
                  rx={15}
                  fill="var(--panel-solid)"
                  stroke={on ? "var(--signal)" : "var(--line-strong)"}
                />
                <text textAnchor="middle" y={4} fontSize="12" fill="var(--text)" fontFamily="var(--font-sans)" fontWeight="500">
                  {w.label}
                </text>
              </g>
            );
          })}
          {/* skill nodes */}
          {skills.map((s) => {
            const p = layout[s.name];
            const c = groupColor[s.group];
            const tier = tierOf(s);
            const r = tier === "Advanced" ? 7 : tier === "Shipped in work" ? 5 : 3.5;
            const left = p.x < W / 2;
            const label = s.short ?? s.name;
            return (
              <g
                key={s.name}
                transform={`translate(${p.x} ${p.y})`}
                opacity={dim(s.name)}
                style={{ transition: "opacity .3s" }}
                onPointerEnter={() => setActive(s.name)}
                onPointerLeave={() => setActive(null)}
                className="cursor-default"
              >
                <circle r={r + 10} fill="transparent" />
                {tier !== "Toolkit" ? <circle r={r + 4} fill="none" stroke={c} strokeOpacity=".35" /> : null}
                <circle r={r} fill={tier === "Toolkit" ? "var(--bg)" : c} stroke={c} />
                <text
                  x={left ? -(r + 8) : r + 8}
                  y={4}
                  textAnchor={left ? "end" : "start"}
                  fontSize="12"
                  fill={tier === "Toolkit" ? "var(--muted)" : "var(--text)"}
                  fontFamily="var(--font-sans)"
                >
                  {label}
                </text>
              </g>
            );
          })}
          {/* group labels */}
          {labels.map((l) => (
            <text
              key={l.text}
              x={l.side === "left" ? l.x + 8 : l.x - 8}
              y={l.y}
              textAnchor={l.side === "left" ? "end" : "start"}
              fontSize="10"
              letterSpacing="2"
              fill={l.color}
              fontFamily="var(--font-mono)"
            >
              {l.text}
            </text>
          ))}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-6 mb-10 hidden flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.68rem] tracking-wide text-muted uppercase md:flex">
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-cyan ring-4 ring-cyan/20" aria-hidden /> Advanced</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-cyan" aria-hidden /> Shipped in work (linked)</span>
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full border border-cyan" aria-hidden /> Toolkit</span>
        <span className="ml-auto normal-case tracking-normal">Hover or focus a skill to trace where it was used.</span>
      </div>

      {/* Accessible list: the primary representation */}
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <div key={g.id}>
            <h3 className="hud-label mb-4 flex items-center gap-2">
              <span className="text-cyan">{g.code}</span> {g.label}
            </h3>
            <ul className="space-y-1">
              {skills
                .filter((s) => s.group === g.id)
                .map((s) => {
                  const tier = tierOf(s);
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        onPointerEnter={() => setActive(s.name)}
                        onPointerLeave={() => setActive(null)}
                        onFocus={() => setActive(s.name)}
                        onBlur={() => setActive(null)}
                        className={`w-full rounded-md px-2 py-1.5 text-left transition-colors hover:bg-cyan/5 ${active === s.name ? "bg-cyan/5" : ""}`}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className={tier === "Toolkit" ? "text-text/80" : "text-text"}>{s.name}</span>
                          <span
                            className={`shrink-0 font-mono text-[0.6rem] tracking-wider uppercase ${
                              tier === "Advanced" ? "text-signal" : tier === "Shipped in work" ? "text-cyan" : "text-muted"
                            }`}
                          >
                            {tier === "Shipped in work" ? "shipped" : tier}
                          </span>
                        </span>
                        {s.usedIn?.length ? (
                          <span className="mt-0.5 block font-mono text-[0.68rem] text-muted">
                            used in: {s.usedIn.map(workLabel).join(", ")}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
