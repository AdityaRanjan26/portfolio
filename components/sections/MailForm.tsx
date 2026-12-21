"use client";

import { useId, useState } from "react";
import { Send } from "lucide-react";
import { getEmail } from "@/lib/email";

/** No backend: composes a mailto: link in the visitor's own mail app. */
export function MailForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const field =
    "mt-2 w-full rounded-md border border-line bg-bg/60 px-3.5 py-3 text-[0.95rem] outline-none transition-colors placeholder:text-muted/70 focus:border-cyan/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/40";

  return (
    <form
      className="panel rounded-lg p-5 md:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const subject = `Hello from ${name || "your portfolio"}`;
        window.location.href = `mailto:${getEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
      }}
    >
      <p className="hud-label">compose / opens your mail app</p>
      <div className="mt-4">
        <label htmlFor={`${id}-name`} className="text-sm text-muted">
          Your name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field}
          placeholder="Ada Lovelace"
        />
      </div>
      <div className="mt-4">
        <label htmlFor={`${id}-msg`} className="text-sm text-muted">
          Message
        </label>
        <textarea
          id={`${id}-msg`}
          name="message"
          required
          rows={5}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className={`${field} resize-y`}
          placeholder="We're hiring an AI/ML intern for…"
        />
      </div>
      <button
        type="submit"
        className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-text text-sm font-medium text-bg transition-opacity hover:opacity-90"
      >
        <Send className="h-4 w-4" aria-hidden /> Write email
      </button>
    </form>
  );
}
