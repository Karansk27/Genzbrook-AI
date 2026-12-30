import type { Metadata } from "next";
import { IndustryGrid } from "@/components/industries/IndustryGrid";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { getIndustries } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/industries", "AI Solutions by Industry", "Proposed AI use cases for healthcare, finance, retail, manufacturing, education, real estate, logistics and hospitality.");

export default async function IndustriesPage() {
  const industries = await getIndustries();
  return (
    <>
      <PageHero
        title="AI shaped by the industry it serves"
        text="Each sector has its own pressures, vocabulary and rules. Explore proposed use cases, sample workflows and the safeguards each one needs."
        crumbs={[{ name: "Industries", href: "/industries" }]}
      >
        <ButtonLink href="/solutions/finder">Find a solution</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">All industries</h2>
          <IndustryGrid industries={industries} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
