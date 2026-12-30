import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ProductPreview } from "@/components/products/ProductPreview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { liveDemoUrl } from "@/content/site";
import { getProducts } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/products", "Products", "Genzbrook AI products for voice and WhatsApp agents, data analytics, knowledge assistants and automation.");

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        title="Products"
        text="Every product carries an honest label: Available, Beta, Coming Soon or Concept."
        crumbs={[{ name: "Products", href: "/products" }]}
      >
        <ButtonLink href="/products/compare">Compare products</ButtonLink>
      </PageHero>
      <section className="section">
        <ul className="shell space-y-20">
          {products.map((p, i) => (
            <li key={p.slug}>
              <Reveal>
                <article className="grid items-center gap-10 lg:grid-cols-2">
                  <div className={i % 2 ? "lg:order-2" : ""}>
                    <Badge>{p.availability}</Badge>
                    <h2 className="h-section mt-4 !text-[clamp(1.6rem,2.6vw,2.2rem)]">
                      <Link href={`/products/${p.slug}`} className="hover:text-link">{p.title}</Link>
                    </h2>
                    <p className="lead mt-4">{p.summary}</p>
                    <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                      {p.features.slice(0, 4).map((f) => (
                        <li key={f} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <ButtonLink href={`/products/${p.slug}`}>Learn More</ButtonLink>
                      {liveDemoUrl(p.demoSlug) && <ButtonLink href={`/demo/${p.demoSlug}`} variant="secondary">Live Demo</ButtonLink>}
                    </div>
                  </div>
                  <TiltCard>
                    <ProductPreview kind={p.preview} image={p.image} title={p.title} />
                  </TiltCard>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
