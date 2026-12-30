import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { BeforeAfterFlow } from "@/components/solutions/BeforeAfterFlow";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionStory } from "@/components/solutions/SolutionStory";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { beforeFlows } from "@/content/flows";
import { brand, demos } from "@/content/site";
import { getIndustries, getProducts, getSolutions } from "@/lib/content/repository";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSolutions()).map(({ slug }) => ({ slug }));
}

const find = async (slug: string) => (await getSolutions()).find((s) => s.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = await find((await params).slug);
  if (!solution) return {};
  return pageMetadata(`/solutions/${solution.slug}`, solution.seoTitle || solution.title, solution.seoDescription || solution.summary);
}

export default async function SolutionPage({ params }: Props) {
  const solution = await find((await params).slug);
  if (!solution) notFound();
  const [industries, products] = await Promise.all([getIndustries(), getProducts()]);
  const demo = demos.find((d) => d.slug === solution.demoSlug);

  return (
    <>
      <PageHero
        title={solution.headline}
        text={solution.summary}
        crumbs={[
          { name: "Solutions", href: "/solutions" },
          { name: solution.title, href: `/solutions/${solution.slug}` },
        ]}
      >
        <ButtonLink href="/contact">Start a Project</ButtonLink>
        <ButtonLink href="/book-a-call" variant="secondary">Book a Call</ButtonLink>
      </PageHero>

      <section className="section">
        <div className="shell">
          <SectionHeading title="How it works" text="Watch the typical path, or pick a step." className="mb-10" />
          <SolutionStory key={solution.slug} slug={solution.slug} title={solution.title} steps={solution.workflow} />
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title={`What is ${solution.title}?`} />
            <p className="lead mt-5">{solution.what}</p>
          </div>
          <div className="surface p-7 md:p-9">
            <h2 className="h-card">Problems it addresses</h2>
            <ul className="mt-5 space-y-4">
              {solution.problems.map((p) => (
                <li key={p} className="flex gap-3 text-[0.95rem] leading-7">
                  <span aria-hidden="true" className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-mist text-link">
                    <X className="size-3" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading title="Key capabilities" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solution.capabilities.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <SpotlightCard className="h-full p-6">
                    <h3 className="h-card">{c.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-ink">{c.text}</p>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {beforeFlows[solution.slug] && (
        <section className="section bg-soft">
          <div className="shell">
            <SectionHeading
              title="Before and after"
              text="A typical manual process, and the same work once the system is in place. Illustrative, not a promise: we map your own process during discovery."
              className="mb-12"
            />
            <BeforeAfterFlow before={beforeFlows[solution.slug]} after={solution.workflow} />
          </div>
        </section>
      )}

      <section className="section bg-soft">
        <div className="shell grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">Industry applications</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {industries.filter((i) => solution.industries.includes(i.slug)).map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="inline-block rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium hover:border-blue hover:text-link">
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Related products</h2>
            <ul className="mt-5 space-y-3">
              {products.filter((p) => solution.products.includes(p.slug)).map((p) => (
                <li key={p.slug}>
                  <TiltCard>
                    <Link href={`/products/${p.slug}`} className="surface flex items-center justify-between gap-3 !rounded-2xl p-4 text-sm font-semibold hover:border-blue">
                      {p.title}
                      <Badge>{p.availability}</Badge>
                    </Link>
                  </TiltCard>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Technology stack</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {solution.stack.map((s) => (
                <li key={s} className="tech-label rounded-md border border-line bg-surface px-2.5 py-1.5">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pt-20">
        <div className="shell">
          <div className="surface flex flex-col items-start gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h2 className="text-2xl font-bold">Demo</h2>
              <p className="mt-2 text-ink">
                {demo
                  ? demo.url ? `The ${demo.title} demo is live.` : `The ${demo.title} demo is not connected yet. A scripted sample is available.`
                  : "There is no public demo for this solution yet. We can walk you through an example on a call."}
              </p>
            </div>
            <ButtonLink href={demo ? `/demo/${demo.slug}` : "/book-a-call"} variant="secondary">
              {demo ? (demo.url ? "Try the demo" : "See sample script") : "Ask for a walkthrough"}
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: solution.title,
          serviceType: solution.title,
          description: solution.seoDescription || solution.summary,
          url: `${brand.url}/solutions/${solution.slug}`,
          provider: { "@type": "Organization", name: brand.name, url: brand.url },
          areaServed: ["India", "Worldwide"],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: solution.title,
          description: solution.summary,
          provider: { "@type": "Organization", name: brand.name, url: brand.url },
        }}
      />
    </>
  );
}
