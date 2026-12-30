import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { IndustryVisual } from "@/components/industries/IndustryVisual";
import { ScenarioExplorer } from "@/components/industries/ScenarioExplorer";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { FlowDiagram } from "@/components/solutions/FlowDiagram";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIndustries, getProducts } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getIndustries()).map(({ slug }) => ({ slug }));
}

const find = async (slug: string) => (await getIndustries()).find((i) => i.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await find((await params).slug);
  if (!industry) return {};
  return pageMetadata(`/industries/${industry.slug}`, industry.seoTitle || `AI for ${industry.title}`, industry.seoDescription || industry.summary);
}

export default async function IndustryPage({ params }: Props) {
  const industry = await find((await params).slug);
  if (!industry) notFound();
  const products = (await getProducts()).filter((p) => industry.products.includes(p.slug));
  const w = industry.workflow;

  return (
    <>
      <PageHero
        title={industry.headline}
        text={industry.summary}
        crumbs={[
          { name: "Industries", href: "/industries" },
          { name: industry.title, href: `/industries/${industry.slug}` },
        ]}
        visual={<IndustryVisual shape={industry.shape} label={`Connected network forming a ${industry.title} symbol`} />}
      >
        <ButtonLink href="#solutions" size="lg">Explore Solutions</ButtonLink>
        <ButtonLink href="#consultation" size="lg" variant="secondary">Talk to us</ButtonLink>
      </PageHero>

      <section className="section" aria-label="Industry challenges">
        <div className="shell">
          <SectionHeading title={`Where ${industry.title.toLowerCase()} teams lose time`} />
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {industry.challenges.map((c, i) => (
              <li key={c.title} className="border-t-2 border-navy/80 pt-5">
                <Reveal delay={i * 0.08}>
                  <h3 className="h-card">{c.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-7 text-ink">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="What AI can do here" text="Practical opportunities, to be validated against your own processes and data." />
          <ul className="relative space-y-4 pl-8">
            <li aria-hidden="true" className="absolute bottom-6 left-2 top-6 w-px bg-gradient-to-b from-blue to-teal" />
            {industry.opportunities.map((o, i) => (
              <li key={o.title} className="relative">
                <span aria-hidden="true" className="absolute -left-[1.85rem] top-7 size-3.5 rounded-full border-[3px] border-teal bg-surface" />
                <Reveal delay={i * 0.06}>
                  <div className="surface p-6">
                    <h3 className="h-card">{o.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-7 text-ink">{o.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="solutions">
        <div className="shell">
          <SectionHeading title="AI solutions we can build" text="Proposed use cases, not a list of finished products or guaranteed capabilities. Scope is confirmed after discovery." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industry.buildable.map((b, i) => (
              <li key={b.title}>
                <Reveal delay={(i % 3) * 0.07} className="h-full">
                  <SpotlightCard className="h-full p-6">
                    <span aria-hidden="true" className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-blue" />
                      <span className="h-px w-7 bg-blue/50" />
                      <span className="size-1.5 rounded-full bg-teal" />
                    </span>
                    <h3 className="h-card mt-4">{b.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink">{b.text}</p>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading title="How one request flows" text="An example of the path from a message to a result." className="mb-12" />
          <FlowDiagram
            label={`${industry.title} AI workflow`}
            steps={[
              { label: "Customer Input", text: w.input },
              { label: "AI Processing", text: w.processing },
              { label: "Intelligent Decision", text: w.decision },
              { label: "Action", text: w.action },
              { label: "Result", text: w.result },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading title="Try sample scenarios" text="See how an assistant should respond, including when it must step aside." className="mb-12" />
          <ScenarioExplorer scenarios={industry.scenarios} />
        </div>
      </section>

      <section className="pb-4">
        <div className="shell">
          <div className="rounded-3xl border border-[#cfe3f2] bg-mist/60 p-7 md:p-10">
            <h2 className="flex items-center gap-3 text-2xl font-bold">
              <ShieldCheck aria-hidden="true" className="size-7 text-link" />
              Privacy, safety and human oversight
            </h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {industry.oversight.map((item) => (
                <li key={item} className="rounded-2xl bg-surface p-5 text-sm leading-7">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section">
          <div className="shell">
            <SectionHeading title="Related products" />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {products.map((p) => (
                <li key={p.slug} className="relative">
                  <SpotlightCard className="flex h-full flex-col items-start p-6">
                    <Badge>{p.availability}</Badge>
                    <h3 className="h-card mt-4">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-ink">{p.summary}</p>
                    <Link href={`/products/${p.slug}`} className="mt-4 text-sm font-semibold text-link after:absolute after:inset-0">
                      Learn More<span className="sr-only"> about {p.title}</span>
                    </Link>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div id="consultation">
        <CtaBand
          title="Let's Build AI for Your Industry."
          text={`Tell us how your ${industry.title.toLowerCase()} team works today and where it gets stuck.`}
          actions={[{ label: "Request Industry Consultation", href: `/book-a-call?industry=${industry.slug}` }]}
        />
      </div>
    </>
  );
}
