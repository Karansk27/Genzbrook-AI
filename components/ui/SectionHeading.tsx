"use client";

import { dictionary, type Key } from "@/components/i18n/dictionary";
import { useLang } from "@/components/i18n/language";
import { TextReveal } from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils/cn";

/** Pass `titleKey` / `textKey` to show translated copy; `title` / `text` stay as plain English text. */
export function SectionHeading({
  title,
  text,
  titleKey,
  textKey,
  center,
  as: Tag = "h2",
  className,
  children,
}: {
  title?: string;
  text?: string;
  titleKey?: Key;
  textKey?: Key;
  center?: boolean;
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
}) {
  const { lang } = useLang();
  const heading = titleKey ? dictionary[lang][titleKey] : (title ?? "");
  const body = textKey ? dictionary[lang][textKey] : text;
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <Tag className="h-section">
        <TextReveal key={lang} text={heading} immediate={Tag === "h1"} />
      </Tag>
      {body && <p className="lead mt-4">{body}</p>}
      {children}
    </div>
  );
}
