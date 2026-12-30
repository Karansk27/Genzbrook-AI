"use client";

import { useEffect } from "react";
import { dictionary, languages, type Key, type Lang } from "./dictionary";
import { useLangStore } from "./store";

/** Kept as a pass-through so existing wrappers still work; the language itself lives in a shared store. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useLang() {
  const [lang, setLang] = useLangStore();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return { lang, setLang };
}

/** Renders interface copy in the visitor's language. Usable from server components. */
export function Localized({ k }: { k: Key }) {
  const { lang } = useLang();
  return <>{dictionary[lang][k]}</>;
}

/** A compact language picker for the header and the mobile menu. */
export function LanguageSelect({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <label className={`inline-flex items-center rounded-full border border-line bg-surface ${className ?? ""}`}>
      <span className="sr-only">{dictionary[lang]["lang.label"]}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="cursor-pointer appearance-none rounded-full bg-transparent py-2 pl-3.5 pr-7 text-sm font-medium text-navy focus-visible:outline-none"
        style={{ backgroundImage: "linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%)", backgroundPosition: "calc(100% - 13px) 55%, calc(100% - 9px) 55%", backgroundSize: "4px 4px, 4px 4px", backgroundRepeat: "no-repeat" }}
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>{l.native}</option>
        ))}
      </select>
    </label>
  );
}

/** Uses the saved CMS text in English and the translation otherwise, so admin edits still show on the English site. */
export function LocalizedOr({ k, fallback }: { k: Key; fallback: string }) {
  const { lang } = useLang();
  return <>{lang === "en" ? fallback : dictionary[lang][k]}</>;
}
