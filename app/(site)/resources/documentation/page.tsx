import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { FlowDiagram } from "@/components/solutions/FlowDiagram";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/resources/documentation", "Documentation", "How Genzbrook AI systems are typically integrated, and what we need from you.");

const needs = [
  ["Access", "An API, webhook or export for each system involved, with a test environment where possible."],
  ["Content", "The approved information an assistant may use, and who keeps it current."],
  ["Rules", "What may be automated, what needs approval and when to hand over."],
  ["People", "A process owner who can review outputs and make decisions."],
];

export default function DocumentationPage() {
  return (
    <>
      <PageHero title="Documentation" text="Product reference documentation will be published when products reach Beta. Until then, this is how integrations are usually put together." crumbs={[{ name: "Resources", href: "/resources" }, { name: "Documentation", href: "/resources/documentation" }]} />
      <section className="section">
        <div className="shell">
          <SectionHeading title="Typical architecture" className="mb-10" />
          <FlowDiagram
            label="Typical integration architecture"
            steps={[
              { label: "Channels", text: "Web, phone or WhatsApp" },
              { label: "API layer", text: "Authentication, validation, rate limits" },
              { label: "Orchestration", text: "Models, retrieval and business rules" },
              { label: "Your systems", text: "Calendar, CRM, orders or documents" },
              { label: "Logs and review", text: "Audit trail and human oversight" },
            ]}
          />
        </div>
      </section>
      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading title="What we need from you" />
          <dl className="mt-10 grid gap-5 sm:grid-cols-2">
            {needs.map(([term, text]) => (
              <div key={term} className="surface p-7">
                <dt className="h-card">{term}</dt>
                <dd className="mt-2 leading-7 text-ink">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
