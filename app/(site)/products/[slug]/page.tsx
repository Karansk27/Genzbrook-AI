import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ProductPreview } from "@/components/products/ProductPreview";
import { Badge } from "@/components/ui/Badge";
import { DemoPreview } from "@/components/products/DemoPreview";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productMedia } from "@/content/products";
import { ProductVideo } from "@/components/products/ProductVideo";
import { brand, demos } from "@/content/site";
import { JsonLd } from "@/lib/seo/jsonld";
import { getIndustries, getProducts } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

const find = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await find((await params).slug);
  if (!product) return {};
  return pageMetadata(`/products/${product.slug}`, product.seoTitle || product.title, product.seoDescription || product.summary);
}

export default async function ProductPage({ params }: Props) {
  const product = await find((await params).slug);
  if (!product) notFound();
  const industries = (await getIndustries()).filter((i) => product.industries.includes(i.slug));
  const demo = demos.find((d) => d.slug === product.demoSlug);
  const media = productMedia[product.slug];
  const released = product.availability === "Available" || product.availability === "Beta";

  return (
    <>
      <PageHero
        title={product.title}
        text={product.summary}
        crumbs={[
          { name: "Products", href: "/products" },
          { name: product.title, href: `/products/${product.slug}` },
        ]}
        visual={
          <div className="flex h-full flex-col justify-center">
            <ProductPreview kind={product.preview} image={product.image} title={product.title} />
          </div>
        }
      >
        <Badge>{product.availability}</Badge>
        <ButtonLink href="#enquire">{released ? "Enquire now" : "Register interest"}</ButtonLink>
        {media ? <ButtonLink href="#demo" variant="secondary">Watch demo</ButtonLink> : demo && <ButtonLink href={`/demo/${demo.slug}`} variant="secondary">{demo.url ? "Live Demo" : "Sample script"}</ButtonLink>}
      </PageHero>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Introduction" />
          <div>
            <p className="lead">{product.description}</p>
            {!released && (
              <p className="mt-5 rounded-xl border border-dashed border-field bg-soft p-4 text-sm leading-6">
                This product is marked <strong>{product.availability}</strong>. It cannot be purchased or deployed yet, and features described here may change.
              </p>
            )}
          </div>
        </div>
      </section>

      {product.modules.length > 0 && (
        <section className="pb-20">
          <div className="shell grid gap-5 md:grid-cols-2">
            {product.modules.map((m) => (
              <div key={m.id} id={m.id} className="rounded-3xl bg-mist/70 p-8">
                <h2 className="text-2xl font-bold">{m.title}</h2>
                <p className="mt-3 leading-7 text-ink">{m.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {media && (
        <section id="demo" className="scroll-mt-24 pb-20">
          <div className="shell">
            <SectionHeading title="Product demo" text="A two-minute walkthrough, from upload to report." className="mb-10" />
            <ProductVideo src={media.video} poster={media.poster} title={product.title} />
          </div>
        </section>
      )}

      {!media && demo && (
        <section className="pb-20">
          <div className="shell">
            <SectionHeading title="Try it" text="See how the product responds to a realistic request." className="mb-10" />
            <DemoPreview demo={demo} />
          </div>
        </section>
      )}

      <section className="section bg-soft">
        <div className="shell grid gap-6 lg:grid-cols-2">
          {[
            { title: released ? "Features" : "Planned features", items: product.features },
            { title: released ? "Benefits" : "Intended benefits", items: product.benefits },
          ].map((block) => (
            <Reveal key={block.title} className="h-full">
              <div className="surface h-full p-8">
                <h2 className="text-2xl font-bold">{block.title}</h2>
                <ul className="mt-6 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-7">
                      <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading title="Supported use cases" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.useCases.map((u) => (
              <li key={u}>
                <SpotlightCard className="flex h-full items-center gap-3 p-5 font-display font-bold">
                  <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-teal ring-4 ring-teal/20" />
                  {u}
                </SpotlightCard>
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">Industries</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {industries.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/industries/${i.slug}`} className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-blue hover:text-link">
                      {i.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Technical capabilities</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {product.capabilities.map((c) => (
                  <li key={c} className="tech-label rounded-md border border-line bg-soft px-2.5 py-1.5">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {media && (
        <section className="pb-20">
          <div className="shell max-w-3xl">
            <SectionHeading title="Frequently asked questions" className="mb-8" />
            {media.faqs.map(([q, a]) => (
              <div key={q} className="border-b border-line py-5">
                <h3 className="text-lg font-bold">{q}</h3>
                <p className="mt-2 leading-7 text-ink">{a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {media?.faqs.length ? <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: media.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} /> : null}
      {released && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: product.title, description: product.summary, url: `${brand.url}/products/${product.slug}`, applicationCategory: "BusinessApplication", operatingSystem: "Web", featureList: product.features, publisher: { "@type": "Organization", name: brand.name, url: brand.url } }} />
      )}

      <div id="enquire">
        <CtaBand
          title={released ? `Talk to us about ${product.title}` : "Interested in early access?"}
          text="Tell us about your use case. It helps us decide what to build first."
          actions={[
            { label: released ? "Send an enquiry" : "Register interest", href: `/contact?service=${encodeURIComponent(product.title)}` },
            { label: "Book a Call", href: "/book-a-call" },
          ]}
        />
      </div>
    </>
  );
}
