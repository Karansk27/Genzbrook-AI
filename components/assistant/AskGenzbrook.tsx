"use client";

import Link from "next/link";
import { MessageSquare, X } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { askAssistant, type AssistantResult } from "@/app/actions/assistant";
import { dictionary } from "@/components/i18n/dictionary";
import { useLang } from "@/components/i18n/language";
import { buttonClass } from "@/components/ui/Button";

/** Searches approved site content only. It shows links to pages rather than generating an answer. */
export function AskGenzbrook() {
  const { lang } = useLang();
  const t = dictionary[lang];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AssistantResult[] | null>(null);
  const [asked, setAsked] = useState("");
  const [pending, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);

  // Phones: stay out of the way of the hero.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast((document.getElementById("hero")?.getBoundingClientRect().bottom ?? 0) < window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setQuery(q);
    setAsked(q);
    startTransition(async () => {
      try {
        setResults(await askAssistant(q));
      } catch {
        setResults([]);
      }
    });
  };

  const suggestions = [t["assistant.s1"], t["assistant.s2"], t["assistant.s3"], t["assistant.s4"]];

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="ask-genzbrook"
          className={`${past ? "" : "max-md:invisible max-md:opacity-0"} fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border border-line bg-surface py-3 pl-4 pr-5 text-sm font-semibold text-navy shadow-card transition hover:border-blue/60 hover:text-link sm:bottom-7 sm:left-7`}
        >
          <MessageSquare aria-hidden="true" className="size-5 text-teal" />
          {t["assistant.open"]}
        </button>
      )}

      {open && (
        <section
          id="ask-genzbrook"
          aria-labelledby="ask-genzbrook-title"
          className="surface fixed bottom-5 left-4 right-4 z-50 max-h-[min(34rem,calc(100dvh-7rem))] overflow-y-auto p-5 shadow-menu sm:bottom-7 sm:left-7 sm:right-auto sm:w-[25rem]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="ask-genzbrook-title" className="font-display text-lg font-bold">{t["assistant.title"]}</h2>
              <p className="mt-1 text-sm text-ink">{t["assistant.intro"]}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t["assistant.close"]}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line hover:bg-mist"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <form
            role="search"
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              ask(query);
            }}
          >
            <label htmlFor="ask-genzbrook-input" className="sr-only">{t["assistant.placeholder"]}</label>
            <input
              ref={input}
              id="ask-genzbrook-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              maxLength={200}
              placeholder={t["assistant.placeholder"]}
              className="field !py-2.5"
            />
            <button type="submit" disabled={pending || !query.trim()} className={buttonClass({ size: "sm" }, "shrink-0")}>
              {t["assistant.send"]}
            </button>
          </form>

          {results === null && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink">{t["assistant.try"]}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1.5 text-left text-xs font-medium hover:border-blue hover:text-link">
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div aria-live="polite" className="mt-4 space-y-3">
            {pending && <p className="text-sm text-ink">…</p>}
            {!pending && results && results.length > 0 && results.map((r) => (
              <article key={`${r.url}-${r.title}`} className="rounded-2xl border border-line p-4">
                <h3 className="font-display text-sm font-bold">{r.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink">{r.summary}</p>
                <Link href={r.url} onClick={() => setOpen(false)} className="mt-2 inline-block text-sm font-semibold text-link">
                  {t["assistant.more"]}
                </Link>
              </article>
            ))}
            {!pending && results && results.length === 0 && asked && (
              <div className="rounded-2xl bg-mist/70 p-4">
                <p className="text-sm leading-6">{t["assistant.none"]}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/book-a-call" className={buttonClass({ size: "sm" })}>{t["cta.book"]}</Link>
                  <Link href="/contact" className={buttonClass({ size: "sm", variant: "secondary" })}>{t["cta.start"]}</Link>
                </div>
              </div>
            )}
          </div>

          <p className="mt-4 text-[0.7rem] leading-5 text-ink">{t["assistant.disclaimer"]}</p>
        </section>
      )}
    </>
  );
}
