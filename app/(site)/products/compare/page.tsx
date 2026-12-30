import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ProductComparison } from "@/components/products/ProductComparison";
import { getIndustries, getProducts } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/products/compare", "Compare Products", "Compare Genzbrook AI products by status, features, benefits and industries.");

export default async function ComparePage() {
  const [products, industries] = await Promise.all([getProducts(), getIndustries()]);
  return (
    <>
      <PageHero
        title="Compare products"
        text="Status is shown first so you know what you can use today and what is still being built."
        crumbs={[
          { name: "Products", href: "/products" },
          { name: "Compare", href: "/products/compare" },
        ]}
      />
      <section className="section">
        <div className="shell">
          <ProductComparison products={products} industryNames={Object.fromEntries(industries.map((i) => [i.slug, i.title]))} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
