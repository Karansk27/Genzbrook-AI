import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { PillarMotion, type PillarKind } from "@/components/sections/PillarMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars: { title: string; text: string; href: string; glyph: PillarKind }[] = [
  { title: "Artificial Intelligence", text: "Language, voice and prediction models applied to a defined job and tested against it.", href: "/solutions/custom-ai-ml", glyph: "intelligence" },
  { title: "Intelligent Automation", text: "Workflows that read, decide the routine cases and pass the rest to a person.", href: "/solutions/ai-automation", glyph: "automation" },
  { title: "Digital Engineering", text: "Web applications, APIs and integrations that put the intelligence in people's hands.", href: "/solutions/digital-engineering", glyph: "engineering" },
  { title: "Data Intelligence", text: "Clean, connected data turned into dashboards, answers and measured forecasts.", href: "/solutions/data-intelligence", glyph: "data" },
];

export function WhatWeDo() {
  return (
    <section className="section !pt-14" aria-labelledby="what-we-do">
      <div className="shell">
        <div id="what-we-do">
          <SectionHeading titleKey="home.whatwedo.title" textKey="home.whatwedo.text" />
        </div>
        <ul className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.title} className="relative">
              <Reveal delay={i * 0.08} className="h-full">
                <SpotlightCard className="flex h-full flex-col p-6">
                  <PillarMotion kind={p.glyph} />
                  <h3 className="h-card mt-6">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-ink">{p.text}</p>
                  <Link href={p.href} className="mt-5 text-sm font-semibold text-link after:absolute after:inset-0">
                    Learn more<span className="sr-only"> about {p.title}</span>
                  </Link>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
