import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { IndustryArt } from "@/components/industries/IndustryArt";
import type { Industry } from "@/types/content";

/** One card per industry: an animated isometric illustration, a plain-language summary and the first three opportunities. */
export function IndustryGrid({ industries, headingLevel: Heading = "h3" }: { industries: Industry[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {industries.map((industry, i) => (
        <li key={industry.slug} className="relative">
          <Reveal delay={(i % 4) * 0.07} className="h-full">
            <SpotlightCard className="group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                <IndustryArt shape={industry.shape} />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <Heading className="h-card">{industry.title}</Heading>
                <p className="mt-2 text-sm leading-6 text-ink">{industry.summary}</p>
                <ul aria-label="AI opportunities" className="mt-4 flex-1 space-y-2 text-[13px] text-navy">
                  {industry.opportunities.slice(0, 3).map((o) => (
                    <li key={o.title} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-teal" />
                      {o.title}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-link after:absolute after:inset-0"
                >
                  Explore Industry<span className="sr-only">: {industry.title}</span>
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
