import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ProductPreview } from "@/components/products/ProductPreview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { getCaseStudies, getIndustries, getProjects } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

const find = async (slug: string) => (await getProjects()).find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find((await params).slug);
  if (!project) return {};
  return pageMetadata(`/portfolio/${project.slug}`, project.seoTitle || project.title, project.seoDescription || project.summary);
}

export default async function ProjectPage({ params }: Props) {
  const project = await find((await params).slug);
  if (!project) notFound();
  const [industries, caseStudies] = await Promise.all([getIndustries(), getCaseStudies()]);
  const industry = industries.find((i) => i.slug === project.industry);
  const caseStudy = caseStudies.find((c) => c.project === project.slug);

  return (
    <>
      <PageHero
        title={project.title}
        text={project.summary}
        crumbs={[
          { name: "Portfolio", href: "/portfolio" },
          { name: project.title, href: `/portfolio/${project.slug}` },
        ]}
      >
        <Badge tone="Concept">{project.kind}</Badge>
        {project.stage && <Badge tone="Coming Soon">{project.stage}</Badge>}
        {industry && (
          <Link href={`/industries/${industry.slug}`} className="text-sm font-semibold text-link hover:underline">{industry.title}</Link>
        )}
      </PageHero>
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr]">
          <dl className="space-y-8">
            {[
              ["Problem statement", project.problem],
              ["Solution", project.solution],
              ["Project details", project.details],
            ].map(([term, text]) => (
              <div key={term} className="border-t-2 border-navy/80 pt-4">
                <dt className="font-display text-xl font-bold">{term}</dt>
                <dd className="mt-3 leading-8 text-ink">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-xl font-bold">Screenshots</h2>
              <ProductPreview kind={project.preview} image={project.image} title={project.title} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Technology stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="tech-label rounded-md border border-line bg-soft px-2.5 py-1.5">{s}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.demoUrl && <ButtonLink href={project.demoUrl} external>Open demo</ButtonLink>}
              {caseStudy && <ButtonLink href={`/resources/case-studies/${caseStudy.slug}`} variant="secondary">Read the case study</ButtonLink>}
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
