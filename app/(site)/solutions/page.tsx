import type { Metadata } from "next";
import Link from "next/link";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { WorkflowExplorer } from "@/components/solutions/WorkflowExplorer";
import { ButtonLink } from "@/components/ui/Button";
import { FallbackIcon, solutionIcons } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSolutions } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/solutions", "AI Solutions", "AI automation, agents, chatbots, RAG systems, data intelligence, digital engineering and custom AI/ML.");

export default async function SolutionsPage() {
  const solutions = await getSolutions();
  return (
    <>
      <PageHero
        title="Solutions that connect into your work"
        text="Seven ways we apply AI and engineering. Most real projects combine two or three of them."
        crumbs={[{ name: "Solutions", href: "/solutions" }]}
      >
        <ButtonLink href="/solutions/finder">Use the AI Solution Finder</ButtonLink>
        <ButtonLink href="/project-estimator" variant="secondary">Estimate a project</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">All solutions</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => {
              const Icon = solutionIcons[s.slug] ?? FallbackIcon;
              return (
                <li key={s.slug} className="relative">
                  <SpotlightCard className="flex h-full flex-col p-7">
                    <Icon aria-hidden="true" className="size-8 text-blue" />
                    <h3 className="h-card mt-5">{s.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-ink">{s.summary}</p>
                    <Link href={`/solutions/${s.slug}`} className="mt-5 text-sm font-semibold text-link after:absolute after:inset-0">
                      Explore {s.title}
                    </Link>
                  </SpotlightCard>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="section bg-soft" id="workflow-explorer">
        <div className="shell">
          <SectionHeading title="Interactive workflow explorer" text="Choose a solution to watch how information moves through it. Select any stage to hold it." className="mb-10" />
          <WorkflowExplorer items={solutions.map((s) => ({ slug: s.slug, title: s.title, headline: s.headline, steps: s.workflow }))} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
