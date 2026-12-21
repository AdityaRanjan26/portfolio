import { BootSkip } from "./BootSkip";

const lines = [
  ["init", "neural-lab v3.0 / aditya-ranjan"],
  ["load", "weights........................ ok"],
  ["load", "projects[4] ................... ok"],
  ["mount", "webgl field ................... ok"],
  ["status", "open to AI/ML internships"],
];

/**
 * First-visit boot overlay. Pure CSS timing (about 1.1s) so it never waits on JS,
 * shown only when the head script sets data-boot="1" (once per session, never with reduced motion).
 * It is aria-hidden and pointer-transparent: content underneath is already rendered and usable.
 */
export function BootSequence() {
  return (
    <div
      aria-hidden
      className="boot pointer-events-none fixed inset-0 z-[90] items-end justify-start bg-bg p-6 md:p-12"
    >
      <div className="font-mono text-xs leading-6 text-muted md:text-sm">
        {lines.map(([k, v], i) => (
          <p key={k + i} className="boot-line" style={{ animationDelay: `${60 + i * 130}ms` }}>
            <span className="text-cyan">&gt; {k}</span> {v}
            {i === lines.length - 1 ? <span className="ml-2 inline-block h-2 w-2 rounded-full bg-signal" /> : null}
          </p>
        ))}
        <div className="mt-4 h-px w-64 overflow-hidden bg-line">
          <div className="h-full w-full origin-left bg-[image:var(--grad)] motion-safe:animate-[boot-bar_.8s_var(--ease-out-expo)_both]" />
        </div>
      </div>
      <BootSkip />
    </div>
  );
}
