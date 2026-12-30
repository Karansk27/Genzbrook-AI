import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectCards } from "@/components/sections/ProjectCards";
import { ButtonLink } from "@/components/ui/Button";
import { getIndustries, getProjects } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/portfolio", "Portfolio", "Internal demonstrations and projects from Genzbrook AI, clearly labelled.");

export default async function PortfolioPage() {
  const [projects, industries] = await Promise.all([getProjects(), getIndustries()]);
  return (
    <>
      <PageHero
        title="Portfolio"
        text="Each entry says whether it is an internal demonstration or a client project. We publish outcomes only when we have measured them."
        crumbs={[{ name: "Portfolio", href: "/portfolio" }]}
      >
        <ButtonLink href="/resources/case-studies">Read case studies</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">Projects</h2>
          <ProjectCards projects={projects} industryNames={Object.fromEntries(industries.map((i) => [i.slug, i.title]))} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
