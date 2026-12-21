import type { Project } from "@/content/projects";
import { InView } from "@/components/motion/InView";

const tone = {
  input: "var(--muted)",
  core: "var(--cyan)",
  model: "var(--violet)",
  output: "var(--signal)",
} as const;

/**
 * Architecture diagram drawn from content data. Edges draw on when scrolled into view,
 * then a signal pulse runs along them. Labels are real text, so it reads without colour.
 */
export function ArchDiagram({
  project,
  size = "sm",
}: {
  project: Pick<Project, "architecture" | "title">;
  size?: "sm" | "lg";
}) {
  const { nodes, edges } = project.architecture;
  const W = 600;
  const H = size === "lg" ? 300 : 220;
  const px = (x: number) => 40 + (x / 100) * (W - 80);
  const py = (y: number) => 24 + (y / 100) * (H - 48);
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const desc = edges.map((e) => `${byId[e.from].label} to ${byId[e.to].label}`).join(", ");

  return (
    <InView as="figure" className="w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`Architecture of ${project.title}: ${desc}.`}
      >
        {edges.map((e, i) => {
          const a = byId[e.from];
          const b = byId[e.to];
          const x1 = px(a.x);
          const y1 = py(a.y);
          const x2 = px(b.x);
          const y2 = py(b.y);
          const mx = (x1 + x2) / 2;
          const d = `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
          const len = Math.hypot(x2 - x1, y2 - y1) * 1.25;
          return (
            <g key={`${e.from}-${e.to}`}>
              <path
                d={d}
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth="1.25"
                className="draw"
                style={{ "--len": len, "--d": `${i * 0.12}s` } as React.CSSProperties}
              />
              <path
                d={d}
                fill="none"
                stroke={tone[b.tone ?? "core"]}
                strokeWidth="2"
                strokeLinecap="round"
                className="pulse-edge"
                style={{ "--d": `${i * 0.35}s` } as React.CSSProperties}
                opacity=".9"
              />
            </g>
          );
        })}
        {nodes.map((n) => {
          const x = px(n.x);
          const y = py(n.y);
          const c = tone[n.tone ?? "core"];
          const w = Math.max(n.label.length, (n.sub ?? "").length) * 6.4 + 22;
          return (
            <g key={n.id} transform={`translate(${x} ${y})`}>
              <rect
                x={-w / 2}
                y={n.sub ? -19 : -13}
                width={w}
                height={n.sub ? 38 : 26}
                rx="5"
                fill="var(--panel-solid)"
                stroke={c}
                strokeOpacity=".55"
              />
              <circle cx={-w / 2} cy="0" r="2.5" fill={c} />
              <text
                y={n.sub ? -3 : 4}
                textAnchor="middle"
                fontSize="11.5"
                fill="var(--text)"
                fontFamily="var(--font-sans)"
                fontWeight="500"
              >
                {n.label}
              </text>
              {n.sub ? (
                <text y="12" textAnchor="middle" fontSize="9" fill="var(--muted)" fontFamily="var(--font-mono)">
                  {n.sub}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </InView>
  );
}

/** Small-screen fallback: the same architecture as an ordered list. */
export function PipelineList({
  project,
  className = "",
}: {
  project: Pick<Project, "architecture">;
  className?: string;
}) {
  const { nodes } = project.architecture;
  return (
    <ol className={`space-y-1.5 ${className}`}>
      {[...nodes]
        .sort((a, b) => a.x - b.x || a.y - b.y)
        .map((n) => (
          <li key={n.id} className="flex items-baseline gap-2.5 font-mono text-xs">
            <span className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full" style={{ background: tone[n.tone ?? "core"] }} aria-hidden />
            <span className="text-text">{n.label}</span>
            {n.sub ? <span className="text-muted">{n.sub}</span> : null}
          </li>
        ))}
    </ol>
  );
}
