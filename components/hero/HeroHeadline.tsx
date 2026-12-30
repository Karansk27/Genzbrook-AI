"use client";

import { TextReveal } from "@/components/animations/TextReveal";
import { dictionary } from "@/components/i18n/dictionary";
import { useLang } from "@/components/i18n/language";

/** The hero headline, in the visitor's language. Re-keys on change so the reveal plays again. */
export function HeroHeadline({ fallback }: { fallback: string }) {
  const { lang } = useLang();
  const text = lang === "en" ? fallback : dictionary[lang]["hero.title"];
  return <TextReveal key={lang} text={text} immediate />;
}
