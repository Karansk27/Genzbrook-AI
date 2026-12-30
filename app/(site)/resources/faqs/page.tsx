import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { FaqSearch } from "@/components/sections/FaqSearch";
import { getFaqs } from "@/lib/content/repository";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/resources/faqs", "Frequently Asked Questions", "Answers about working with Genzbrook AI, products, data and security.");

export default async function FaqPage() {
  const faqs = await getFaqs();
  return (
    <>
      <PageHero title="Frequently asked questions" text="Search or filter by topic." crumbs={[{ name: "Resources", href: "/resources" }, { name: "FAQs", href: "/resources/faqs" }]} />
      <section className="section">
        <div className="shell">
          <FaqSearch faqs={faqs} />
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.title, acceptedAnswer: { "@type": "Answer", text: f.summary } })),
        }}
      />
    </>
  );
}
