import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { Process } from "@/components/sections/Process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/company/approach", "Our Approach", "How Genzbrook AI works: discover, analyze, strategize, design and develop, deploy, optimize and support.");

const principles = [
  ["Problem before model", "If a simple rule or form solves it, we will say so."],
  ["Prove the risky part first", "A small prototype answers more than a long specification."],
  ["People stay accountable", "Judgement calls have a named human owner."],
  ["Measure against a baseline", "We compare with how the work is done today."],
];

export default function ApproachPage() {
  return (
    <>
      <PageHero title="Our approach" text="Six connected stages, short feedback loops and no surprises at the end." crumbs={[{ name: "Company", href: "/company" }, { name: "Our Approach", href: "/company/approach" }]} />
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">The six stages</h2>
          <Process />
        </div>
      </section>
      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading title="Principles we hold to" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {principles.map(([title, text]) => (
              <li key={title} className="surface p-7">
                <h3 className="h-card">{title}</h3>
                <p className="mt-2 leading-7 text-ink">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
