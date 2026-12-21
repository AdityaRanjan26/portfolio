"use client";

import { useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Download,
  FileText,
  Hash,
  Layers,
  Search,
  Sparkles,
  SunMoon,
} from "lucide-react";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { sections } from "@/lib/sections";
import { search, type Doc } from "@/lib/search";
import { scrollToId } from "@/lib/scroll";
import { toggleTheme } from "@/lib/theme";
import { getEmail } from "@/lib/email";
import { copyText } from "@/lib/clipboard";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  keywords?: string;
  run: () => void;
};

const ic = "h-4 w-4";

function matches(item: Item, q: string) {
  const hay = `${item.label} ${item.keywords ?? ""} ${item.group}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((t) => {
      if (hay.includes(t)) return true;
      // tiny subsequence fallback so "rsm" finds "resume"
      let i = 0;
      for (const ch of hay) if (ch === t[i]) i++;
      return i === t.length && t.length > 2;
    });
}

export function CommandPalette({ hasResume }: { hasResume: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const listId = useId();

  const go = useCallback(
    (href: string) => {
      const [path, hash] = href.split("#");
      if (hash && (path === "" || path === "/") && pathname === "/") scrollToId(hash);
      else router.push(href);
    },
    [pathname, router],
  );

  const items = useMemo<Item[]>(() => {
    const nav: Item[] = [
      { id: "home", group: "Navigate", label: "Home", hint: "00", icon: <Hash className={ic} />, run: () => (pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : router.push("/")), keywords: "top hero start" },
      ...sections.map<Item>((s) => ({
        id: `nav-${s.id}`,
        group: "Navigate",
        label: s.label,
        hint: s.num,
        icon: <Hash className={ic} />,
        run: () => go(`/#${s.id}`),
        keywords: "section go jump",
      })),
    ];
    const proj: Item[] = projects.map((p) => ({
      id: `p-${p.slug}`,
      group: "Projects",
      label: p.title,
      hint: p.caseStudy ? "case study" : "card",
      icon: <Layers className={ic} />,
      keywords: `${p.tags.join(" ")} ${p.event ?? ""} project`,
      run: () => go(p.caseStudy ? `/projects/${p.slug}` : "/#projects"),
    }));
    const actions: Item[] = [
      { id: "copy-email", group: "Actions", label: "Copy email address", icon: <Copy className={ic} />, keywords: "mail contact", run: () => copyText(getEmail(), "Email copied to clipboard") },
      { id: "resume-open", group: "Actions", label: "Open resume", icon: <FileText className={ic} />, keywords: "cv pdf", run: () => window.open("/resume", "_blank", "noopener") },
      ...(hasResume
        ? [{ id: "resume-dl", group: "Actions", label: "Download resume (PDF)", icon: <Download className={ic} />, keywords: "cv pdf", run: () => { const a = document.createElement("a"); a.href = site.resumePath; a.download = "Aditya-Ranjan-Resume.pdf"; a.click(); } }]
        : []),
      { id: "theme", group: "Actions", label: "Toggle theme (dark / paper)", icon: <SunMoon className={ic} />, keywords: "light dark mode color", run: toggleTheme },
      { id: "gh", group: "Links", label: "GitHub", hint: "AdityaRanjan26", icon: <GitHubIcon className={ic} />, keywords: "code repo", run: () => window.open(site.socials.github, "_blank", "noopener") },
      { id: "li", group: "Links", label: "LinkedIn", icon: <LinkedInIcon className={ic} />, keywords: "profile", run: () => window.open(site.socials.linkedin, "_blank", "noopener") },
    ];
    return [...nav, ...proj, ...actions];
  }, [go, hasResume, pathname, router]);

  const answers: Doc[] = useMemo(() => (q.trim().length > 1 ? search(q, 5) : []), [q]);

  const visible = useMemo(() => {
    const cmds = q.trim() ? items.filter((i) => matches(i, q.trim())) : items;
    const asks: Item[] = answers.map((d) => ({
      id: `ask-${d.id}`,
      group: "Ask Aditya",
      label: d.title,
      hint: d.kind,
      icon: <Sparkles className={ic} />,
      keywords: d.body,
      run: () => go(d.href),
    }));
    // When the query reads like a question, answers come first.
    const questiony = /\?|^(what|who|where|when|how|which|is|does|did|can)\b/i.test(q.trim());
    return questiony || cmds.length === 0 ? [...asks, ...cmds] : [...cmds, ...asks];
  }, [answers, go, items, q]);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const show = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    setQ("");
    setActive(0);
    d.showModal();
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else show();
      }
    };
    const onEvt = (e: Event) => ((e as CustomEvent<{ open: boolean }>).detail.open ? show() : close());
    window.addEventListener("keydown", onKey);
    window.addEventListener("ar:palette", onEvt);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("ar:palette", onEvt);
    };
  }, [close, show]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-idx="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (i: number) => {
    const item = visible[i];
    if (!item) return;
    close();
    // let the dialog close (and restore focus) before navigating
    setTimeout(item.run, 10);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, visible.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Home") {
      setActive(0);
    } else if (e.key === "End") {
      setActive(visible.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(active);
    }
  };

  const top = answers[0];
  let lastGroup = "";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-text backdrop:bg-black/60 backdrop:backdrop-blur-sm open:flex open:items-start open:justify-center"
    >
      {open ? (
        <div className="panel hud mt-[12vh] flex max-h-[70vh] w-[min(40rem,calc(100vw-2rem))] flex-col rounded-xl bg-panel-solid/95 shadow-2xl motion-safe:animate-[toast-in_.35s_var(--ease-out-expo)]">
          <div className="flex items-center gap-3 border-b border-line px-4 focus-within:border-cyan/50">
            <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={visible[active] ? `${listId}-${active}` : undefined}
              aria-autocomplete="list"
              aria-label="Type a command, or ask about Aditya"
              placeholder="Type a command, or ask: what's his CGPA?"
              className="h-14 w-full bg-transparent text-[0.95rem] outline-none placeholder:text-muted/80 focus-visible:outline-none"
              spellCheck={false}
              autoComplete="off"
            />
            <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[0.625rem] text-muted sm:block">
              ESC
            </kbd>
          </div>

          {top ? (
            <div className="border-b border-line px-4 py-3" aria-live="polite">
              <p className="hud-label mb-1.5 flex items-center gap-2 text-violet-text">
                <Sparkles className="h-3 w-3" aria-hidden /> Ask Aditya / best match
              </p>
              <p className="text-sm">
                <span className="font-medium">{top.title}.</span>{" "}
                <span className="text-muted">{top.body}</span>
              </p>
            </div>
          ) : null}

          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="Results"
            className="overflow-y-auto overscroll-contain p-2"
            data-lenis-prevent
          >
            {visible.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-muted">
                Nothing matched. Try &ldquo;LNN&rdquo;, &ldquo;resume&rdquo; or &ldquo;internship&rdquo;.
              </p>
            ) : (
              visible.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                const isActive = i === active;
                return (
                  <div key={item.id}>
                    {header ? (
                      <p className="hud-label px-3 pt-3 pb-1.5" aria-hidden>
                        {header}
                      </p>
                    ) : null}
                    <div
                      id={`${listId}-${i}`}
                      data-idx={i}
                      role="option"
                      aria-selected={isActive}
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(i)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        isActive ? "bg-cyan/10 text-text" : "text-muted"
                      }`}
                    >
                      <span className={isActive ? "text-cyan" : ""} aria-hidden>
                        {item.icon}
                      </span>
                      <span className="flex-1 truncate">
                        {item.label}
                        <span className="sr-only">, {item.group}</span>
                      </span>
                      {item.hint ? (
                        <span className="font-mono text-[0.625rem] tracking-wider text-muted uppercase">
                          {item.hint}
                        </span>
                      ) : null}
                      {isActive ? (
                        item.group === "Links" ? (
                          <ArrowUpRight className="h-3.5 w-3.5 text-cyan" aria-hidden />
                        ) : (
                          <CornerDownLeft className="h-3.5 w-3.5 text-cyan" aria-hidden />
                        )
                      ) : null}
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.625rem] tracking-wider text-muted uppercase">
            <span>↑↓ navigate · ↵ select</span>
            <span>local search, no data leaves your browser</span>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
