import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HudCorners } from "@/components/ui/Hud";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col justify-center pt-24">
      <p className="hud-label">
        <span className="text-danger">error</span> / route not in training data
      </p>
      <h1 className="mt-6 font-display text-[clamp(5rem,22vw,16rem)] leading-[0.85] font-semibold tracking-[-0.05em]">
        4<span className="text-gradient">0</span>4
      </h1>
      <div className="panel hud mt-10 max-w-xl rounded-lg p-5 font-mono text-sm">
        <HudCorners />
        <p>
          <span className="text-signal">aditya@lab</span>:~$ open {"<this page>"}
        </p>
        <p className="mt-1 text-muted">
          <span className="text-danger">✗</span> prediction confidence: 0.00. This page does not exist (or was pruned).
        </p>
      </div>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-md bg-text px-4 py-2.5 text-sm font-medium text-bg hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to the home page
      </Link>
    </section>
  );
}
