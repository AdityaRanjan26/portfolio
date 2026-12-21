"use client";

import { useIsClient } from "@/lib/useIsClient";
import { Copy, Mail, Phone } from "lucide-react";
import { copyText } from "@/lib/clipboard";
import { getEmail, getPhone, hasPhone } from "@/lib/email";

/** mailto link assembled after hydration, so the address is not in the HTML. */
export function EmailLink({
  className,
  children,
  subject,
}: {
  className?: string;
  children?: React.ReactNode;
  subject?: string;
}) {
  const client = useIsClient();
  const href = client
    ? `mailto:${getEmail()}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`
    : "#contact";
  return (
    <a href={href} className={className}>
      {children ?? (
        <>
          <Mail className="h-4 w-4" aria-hidden /> Email
        </>
      )}
    </a>
  );
}

/** Shows the address (assembled client-side) as text. */
export function EmailText({ className }: { className?: string }) {
  const client = useIsClient();
  return <span className={className}>{client ? getEmail() : "loading address…"}</span>;
}

export function CopyEmailButton({ className, label = "Copy email" }: { className?: string; label?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => copyText(getEmail(), "Email copied to clipboard")}
    >
      <Copy className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}

/** Phone: click-to-copy only, never printed in page text. Hidden until a number is set in content/site.ts. */
export function CopyPhoneButton({ className }: { className?: string }) {
  if (!hasPhone()) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => copyText(getPhone(), "Phone number copied")}
    >
      <Phone className="h-3.5 w-3.5" aria-hidden />
      Copy phone
    </button>
  );
}
