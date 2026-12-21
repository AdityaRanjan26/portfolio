/** Small static-ish visual for Juvo: text + voice in, insight out, crisis path to a webhook. */
export function JuvoViz() {
  return (
    <figure className="flex h-full flex-col justify-center gap-4">
      <div className="flex items-end gap-[3px]" aria-hidden>
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-violet/70 motion-safe:animate-[eq_1.2s_ease-in-out_infinite_alternate]"
            style={{ height: `${10 + Math.abs(Math.sin(i * 0.7)) * 34}px`, animationDelay: `${(i % 9) * 0.09}s` }}
          />
        ))}
      </div>
      <div className="space-y-1.5" aria-hidden>
        <span className="block h-1.5 w-11/12 rounded bg-line-strong" />
        <span className="block h-1.5 w-8/12 rounded bg-line-strong" />
        <span className="block h-1.5 w-9/12 rounded bg-line-strong" />
      </div>
      <figcaption className="font-mono text-[0.65rem] tracking-wider text-muted uppercase">
        text + voice → insights → crisis webhook
      </figcaption>
    </figure>
  );
}
