"use client";

import { Moon, Sun } from "lucide-react";
import { useLang } from "@/components/i18n/language";
import { dictionary } from "@/components/i18n/dictionary";
import { useThemeStore } from "@/components/i18n/store";

export function ThemeToggle({ className }: { className?: string }) {
  const { lang } = useLang();
  const [dark, setDark] = useThemeStore();

  const toggle = () => setDark(!dark);

  const label = dark ? dictionary[lang]["theme.light"] : dictionary[lang]["theme.dark"];

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={dark}
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-navy transition hover:border-blue/60 hover:text-link ${className ?? ""}`}
    >
      {dark ? <Sun aria-hidden="true" className="size-[1.05rem]" /> : <Moon aria-hidden="true" className="size-[1.05rem]" />}
    </button>
  );
}
