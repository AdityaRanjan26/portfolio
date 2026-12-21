import { InView } from "@/components/motion/InView";

/**
 * Directional accuracy. Only the LNN figure is real and labelled with a number.
 * Baselines are drawn qualitatively (shorter, faded ends, no values), because the exact
 * baseline figures are not published here. Do not add numbers without the source results.
 */
const bars = [
  { label: "LNN (LTC + NCP + attention)", value: 58.77, real: true },
  { label: "Transformer", value: null, real: false },
  { label: "LSTM", value: null, real: false },
];

export function LnnChart() {
  return (
    <InView as="figure" className="lnn flex h-full flex-col">
      <figcaption className="mb-4 flex items-center justify-between font-mono text-[0.65rem] tracking-wider text-muted uppercase">
        <span>directional accuracy</span>
        <span>3-seed ensemble</span>
      </figcaption>
      <div className="flex flex-1 flex-col justify-center gap-5">
        {bars.map((b, i) => (
          <div key={b.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-xs">
              <span className={b.real ? "text-text" : "text-muted"}>{b.label}</span>
              {b.real ? (
                <span className="font-display text-xl font-medium text-gradient tabular-nums">{b.value}%</span>
              ) : (
                <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.6rem] text-muted uppercase">
                  baseline
                </span>
              )}
            </div>
            <div className="relative h-2.5 overflow-hidden rounded-full bg-line/60">
              {b.real ? (
                <div
                  className="lnn-bar absolute inset-y-0 left-0 rounded-full bg-[image:var(--grad)] shadow-[0_0_16px_rgb(76_201_240/0.5)]"
                  style={{ "--w": `${b.value}%`, "--d": "0s" } as React.CSSProperties}
                />
              ) : (
                <div
                  className="lnn-bar absolute inset-y-0 left-0 rounded-full bg-[repeating-linear-gradient(135deg,var(--line-strong)_0_4px,transparent_4px_8px)] [mask-image:linear-gradient(to_right,#000_70%,transparent)]"
                  style={{ "--w": "50%", "--d": `${0.15 * i}s` } as React.CSSProperties}
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">
        LNN outperformed both baselines with statistical significance (p &lt; 0.05). Baseline bars are
        qualitative: their exact figures are not shown here.
      </p>
    </InView>
  );
}
