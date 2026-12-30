import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionFinder } from "@/components/solutions/SolutionFinder";
import { getIndustries, getProducts, getSolutions } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/solutions/finder", "AI Solution Finder", "Answer four questions and see which AI solutions fit your business, with the reasons.");

export default async function FinderPage() {
  const [solutions, products, industries] = await Promise.all([getSolutions(), getProducts(), getIndustries()]);
  return (
    <>
      <PageHero
        title="AI Solution Finder"
        text="Four questions, a transparent match. It runs in your browser and nothing you select is sent to us."
        crumbs={[
          { name: "Solutions", href: "/solutions" },
          { name: "Solution Finder", href: "/solutions/finder" },
        ]}
      />
      <section className="section">
        <div className="shell">
          <SolutionFinder solutions={solutions} products={products} industries={industries.map(({ slug, title }) => ({ slug, title }))} />
        </div>
      </section>
    </>
  );
}
