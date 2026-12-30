import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { getCaseStudies } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCaseStudies()).map(({ slug }) => ({ slug }));
}

const find = async (slug: string) => (await getCaseStudies()).find((s) => s.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await find((await params).slug);
  if (!study) return {};
  return pageMetadata(`/resources/case-studies/${study.slug}`, study.seoTitle || study.title, study.seoDescription || study.summary);
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await find((await params).slug);
  if (!study) notFound();

  const blocks = [
    ["Context", study.context],
    ["Challenge", study.challenge],
    ["Approach", null],
    ["Solution", study.solution],
    ["Results", study.results],
  ] as const;

  return (
    <>
      <PageHero title={study.title} text={study.summary} crumbs={[{ name: "Case Studies", href: "/resources/case-studies" }, { name: study.title, href: `/resources/case-studies/${study.slug}` }]}>
        {study.project && <ButtonLink href={`/portfolio/${study.project}`} variant="secondary">View the project</ButtonLink>}
      </PageHero>
      <article className="section">
        <div className="shell !max-w-4xl">
          {blocks.map(([title, text]) => (
            <section key={title} className="grid gap-4 border-t border-line py-9 md:grid-cols-[12rem_1fr]">
              <h2 className="text-xl font-bold">{title}</h2>
              {text === null ? (
                <ol className="list-decimal space-y-3 pl-5 leading-8 text-ink marker:font-semibold marker:text-link">
                  {study.approach.map((step) => <li key={step}>{step}</li>)}
                </ol>
              ) : (
                <p className="leading-8 text-ink">{text}</p>
              )}
            </section>
          ))}
        </div>
      </article>
      <CtaBand />
    </>
  );
}
