import type { Metadata } from "next";
import { ProjectEstimator } from "@/components/forms/ProjectEstimator";
import { PageHero } from "@/components/layout/PageHero";
import { getIndustries, getSolutions } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/project-estimator", "Project Estimator", "Describe your project and request a scoped estimate from Genzbrook AI.");

export default async function EstimatorPage() {
  const [industries, solutions] = await Promise.all([getIndustries(), getSolutions()]);
  return (
    <>
      <PageHero title="Project estimator" text="Describe what you need. We review it and reply with an estimate; no automatic price is generated." crumbs={[{ name: "Project Estimator", href: "/project-estimator" }]} />
      <section className="section">
        <div className="shell">
          <ProjectEstimator industries={industries.map((i) => i.title)} services={solutions.map((s) => s.title)} />
        </div>
      </section>
    </>
  );
}
