import { readFile } from "node:fs/promises";
import { join } from "node:path";

const dir = join(process.cwd(), "assets", "og");

export async function ogFonts() {
  const [display, sans, mono] = await Promise.all([
    readFile(join(dir, "unbounded-latin-600-normal.woff")),
    readFile(join(dir, "Geist-Regular.ttf")),
    readFile(join(dir, "GeistMono-Regular.ttf")),
  ]);
  return [
    { name: "Unbounded", data: display, weight: 600 as const, style: "normal" as const },
    { name: "Geist", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

export async function ogPhoto() {
  const buf = await readFile(join(process.cwd(), "public", "aditya-ranjan.jpg"));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

/** Deterministic little network drawn behind the OG card. */
export function ogNetwork(w: number, h: number) {
  let s = 11;
  const r = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const pts = Array.from({ length: 46 }, () => ({ x: w * 0.42 + r() * w * 0.58, y: r() * h }));
  const lines: string[] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: (q.x - p.x) ** 2 + (q.y - p.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach((n) => lines.push(`M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${pts[n.j].x.toFixed(1)} ${pts[n.j].y.toFixed(1)}`));
  });
  return { pts, d: lines.join("") };
}
