import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { site } from "@/content/site";
import { hasResume } from "@/lib/resume";
import { EmailLink } from "@/components/ui/ContactActions";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Aditya Ranjan, AI/ML Engineer.",
  alternates: { canonical: "/resume" },
};

/**
 * /resume opens the PDF when public/Aditya-Ranjan-Resume.pdf exists (checked at build time).
 * TODO(Aditya): drop the PDF into /public and redeploy. Until then this page explains.
 */
export default function ResumePage() {
  if (hasResume()) redirect(site.resumePath);
  return (
    <section className="container-x flex min-h-[70vh] flex-col justify-center pt-24">
      <p className="hud-label">
        <span className="text-warn">pending</span> / resume.pdf
      </p>
      <h1 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">
        The resume PDF is being updated.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        In the meantime, the highlights are on this site, and you can email Aditya Ranjan for a copy.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <EmailLink
          subject="Resume request"
          className="flex h-11 items-center gap-2 rounded-md bg-text px-4 text-sm font-medium text-bg hover:opacity-90"
        />
        <Link href="/" className="flex h-11 items-center rounded-md border border-line-strong px-4 text-sm hover:border-cyan/60">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
