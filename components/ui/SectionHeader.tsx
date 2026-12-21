type Props = {
  num: string;
  label: string;
  title: React.ReactNode;
  kicker?: React.ReactNode;
  id?: string;
};

export function SectionHeader({ num, label, title, kicker, id }: Props) {
  return (
    <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10">
      <p className="hud-label flex items-center gap-3 pt-2" data-reveal>
        <span className="text-cyan">{num}</span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        <span>{label}</span>
      </p>
      <div data-reveal style={{ "--rd": "80ms" } as React.CSSProperties}>
        <h2
          id={id}
          className="font-display text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.02em] text-balance outline-none"
        >
          {title}
        </h2>
        {kicker ? <p className="mt-4 max-w-2xl text-pretty text-muted md:text-lg">{kicker}</p> : null}
      </div>
    </header>
  );
}
