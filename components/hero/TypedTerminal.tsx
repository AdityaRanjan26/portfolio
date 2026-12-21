"use client";

import { useEffect, useState } from "react";

const COMMANDS = [
  "train --model lnn --epochs 100",
  "rag serve --local-llm --air-gapped",
  "graph detect --temporal --explain",
  "score payment --risk low|medium|high",
  "status --open-to ai-ml-internships",
];

/** Typed terminal line cycling through real things Aditya Ranjan works on. */
export function TypedTerminal() {
  const [text, setText] = useState(COMMANDS[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = COMMANDS[0].length;
    let dir: 1 | -1 = -1;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const cmd = COMMANDS[i];
      n += dir;
      setText(cmd.slice(0, Math.max(n, 0)));
      let wait = dir === 1 ? 45 + Math.random() * 55 : 22;
      if (dir === 1 && n >= cmd.length) {
        dir = -1;
        wait = 2200;
      } else if (dir === -1 && n <= 0) {
        dir = 1;
        i = (i + 1) % COMMANDS.length;
        wait = 300;
      }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <p className="font-mono text-[0.8rem] text-muted sm:text-sm">
      <span className="sr-only">Things Aditya Ranjan works on: {COMMANDS.join("; ")}.</span>
      <span aria-hidden>
      <span className="text-signal">aditya@lab</span>
      <span className="text-muted">:</span>
      <span className="text-cyan">~</span>
      <span className="text-muted">$ </span>
      <span className="text-text">{text}</span>
      <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-cyan/80" />
      </span>
    </p>
  );
}
