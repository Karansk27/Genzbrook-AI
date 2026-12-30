import type { Metadata } from "next";
import Link from "next/link";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { getCaseStudies } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/resources/case-studies", "Case Studies", "How Genzbrook AI approaches projects, with internal demonstrations clearly labelled.");

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();
  return (
    <>
      <PageHero title="Case studies" text="Challenge, approach, solution and results. Results appear only when they have been measured." crumbs={[{ name: "Resources", href: "/resources" }, { name: "Case Studies", href: "/resources/case-studies" }]} />
      <section className="section">
        <div className="shell">
          {studies.length === 0 ? (
            <p className="surface p-8 text-ink">No case studies are published yet.</p>
          ) : (
            <ul className="grid gap-5 md:grid-cols-2">
              {studies.map((s) => (
                <li key={s.slug} className="relative">
                  <SpotlightCard className="h-full p-7">
                    <h2 className="text-xl font-bold">
                      <Link href={`/resources/case-studies/${s.slug}`} className="after:absolute after:inset-0">{s.title}</Link>
                    </h2>
                    <p className="mt-3 leading-7 text-ink">{s.summary}</p>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
