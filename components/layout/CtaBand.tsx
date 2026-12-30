"use client";

import { FlowLines } from "@/components/animations/FlowLines";
import { TextReveal } from "@/components/animations/TextReveal";
import { dictionary } from "@/components/i18n/dictionary";
import { useLang } from "@/components/i18n/language";
import { ButtonLink } from "@/components/ui/Button";

/** Without props it shows the homepage call to action, translated. Pages can pass their own copy. */
export function CtaBand({
  title,
  text,
  actions,
}: {
  title?: string;
  text?: string;
  actions?: { label: string; href: string }[];
}) {
  const { lang } = useLang();
  const t = dictionary[lang];
  const heading = title ?? t["cta.title"];
  const body = text ?? t["cta.text"];
  const buttons = actions ?? [
    { label: t["cta.start"], href: "/contact" },
    { label: t["cta.book"], href: "/book-a-call" },
    { label: t["cta.demo"], href: "/demo#request" },
  ];

  return (
    <section className="section">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(130deg,var(--c-soft)_0%,var(--c-mist)_55%,var(--c-tint)_100%)] px-6 py-16 text-center md:px-14 md:py-20">
          <FlowLines className="absolute inset-x-0 bottom-0 h-40 opacity-80" />
          <div className="relative">
            <h2 className="h-section mx-auto max-w-3xl">
              <TextReveal key={lang} text={heading} />
            </h2>
            <p className="lead mx-auto mt-4 max-w-xl">{body}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              {buttons.map((a, i) => (
                <ButtonLink key={a.href} href={a.href} size="lg" variant={i === 0 ? "primary" : "secondary"}>
                  {a.label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
