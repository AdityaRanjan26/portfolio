"use client";

import { useId, useState } from "react";
import { ShieldAlert, ShieldCheck, TriangleAlert, UserCheck } from "lucide-react";

type Level = "low" | "medium" | "high";

const scenarios: Record<Level, { payee: string; amount: string; why: string }> = {
  low: { payee: "Grocery store", amount: "₹640", why: "Matches your usual pattern" },
  medium: { payee: "New payee", amount: "₹18,000", why: "Larger than usual, first time paying this person" },
  high: { payee: "New payee, late night", amount: "₹49,999", why: "Far outside your usual pattern" },
};

/**
 * Tiny interactive demo of Avaran's three outcomes. Illustrative values only.
 * Keyboard: the selector is a radio group (arrow keys move between levels).
 */
export function AvaranDemo() {
  const [level, setLevel] = useState<Level>("medium");
  const name = useId();
  const s = scenarios[level];

  return (
    <div className="flex h-full flex-col gap-4">
      <fieldset>
        <legend className="mb-2 font-mono text-[0.65rem] tracking-wider text-muted uppercase">
          Try a payment / risk level
        </legend>
        <div className="grid grid-cols-3 gap-1 rounded-md border border-line p-1">
          {(["low", "medium", "high"] as Level[]).map((l) => (
            <label
              key={l}
              className={`relative cursor-pointer rounded px-2 py-1.5 text-center font-mono text-xs capitalize transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cyan ${
                level === l
                  ? l === "low"
                    ? "bg-signal/15 text-signal"
                    : l === "medium"
                      ? "bg-warn/15 text-warn"
                      : "bg-danger/15 text-danger"
                  : "text-muted hover:text-text"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={l}
                checked={level === l}
                onChange={() => setLevel(l)}
                className="sr-only"
              />
              {l}
            </label>
          ))}
        </div>
      </fieldset>

      {/* phone */}
      <div className="relative mx-auto w-full max-w-[15rem] flex-1 rounded-[1.6rem] border border-line-strong bg-bg p-2.5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.6)]">
        <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-line-strong" aria-hidden />
        <div className="rounded-[1.1rem] bg-bg-2 p-3">
          <p className="font-mono text-[0.6rem] text-muted uppercase">Paying</p>
          <p className="mt-0.5 text-sm font-medium">{s.payee}</p>
          <p className="font-display text-2xl font-medium tracking-tight">{s.amount}</p>

          <div aria-live="polite" className="mt-3">
            {level === "low" ? (
              <div key="low" className="rounded-lg border border-signal/30 bg-signal/[0.07] p-2.5 motion-safe:animate-[toast-in_.4s_var(--ease-out-expo)]">
                <p className="flex items-center gap-1.5 text-xs font-medium text-signal">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Low risk
                </p>
                <p className="mt-1 text-[0.7rem] text-muted">{s.why}. Choose a UPI app:</p>
                <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden>
                  {["A", "B", "C"].map((a) => (
                    <span key={a} className="grid h-8 place-items-center rounded-md border border-line font-mono text-[0.6rem] text-muted">
                      UPI {a}
                    </span>
                  ))}
                </div>
              </div>
            ) : level === "medium" ? (
              <div key="med" className="rounded-lg border border-warn/40 bg-warn/[0.08] p-2.5 motion-safe:animate-[toast-in_.4s_var(--ease-out-expo)]">
                <p className="flex items-center gap-1.5 text-xs font-medium text-warn">
                  <TriangleAlert className="h-3.5 w-3.5" aria-hidden /> Medium risk
                </p>
                <p className="mt-1 text-[0.7rem] text-muted">{s.why}. Double-check before you continue.</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[0.65rem]" aria-hidden>
                  <span className="rounded-md border border-line py-1.5 text-center text-muted">Cancel</span>
                  <span className="rounded-md bg-warn/20 py-1.5 text-center text-warn">Continue</span>
                </div>
              </div>
            ) : (
              <div key="high" className="rounded-lg border border-danger/40 bg-danger/[0.08] p-2.5 motion-safe:animate-[toast-in_.4s_var(--ease-out-expo)]">
                <p className="flex items-center gap-1.5 text-xs font-medium text-danger">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden /> High risk
                </p>
                <p className="mt-1 text-[0.7rem] text-muted">{s.why}.</p>
                <p className="mt-2 flex items-center gap-1.5 rounded-md border border-line px-2 py-1.5 text-[0.65rem]">
                  <UserCheck className="h-3.5 w-3.5 text-cyan" aria-hidden />
                  Approval request sent to your trusted contact
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="text-center font-mono text-[0.6rem] tracking-wider text-muted uppercase">illustrative values</p>
    </div>
  );
}
