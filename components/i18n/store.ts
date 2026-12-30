"use client";

import { useSyncExternalStore } from "react";
import { languages, type Lang } from "./dictionary";
import { THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * Language and theme live in tiny external stores, so every component reads the same value
 * without effects copying it into state. The server always renders the defaults (English, light).
 */
const LANG_KEY = "gb-lang";
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
};

const isLang = (value: string | null): value is Lang => languages.some((l) => l.code === value);

const readLang = (): Lang => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return isLang(saved) ? saved : "en";
  } catch {
    return "en";
  }
};

export function useLangStore(): [Lang, (lang: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Lang);
  const setLang = (next: Lang) => {
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* storage blocked: the choice lasts for this page view only */
    }
    notify();
  };
  return [lang, setLang];
}

const readDark = () => document.documentElement.classList.contains("dark");

export function useThemeStore(): [boolean, (dark: boolean) => void] {
  const dark = useSyncExternalStore(subscribe, readDark, () => true);
  const setDark = (next: boolean) => {
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* ignore */
    }
    notify();
  };
  return [dark, setDark];
}
