import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { Capabilities } from "@/components/sections/Capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/company/technology", "Our Technology", "The technologies Genzbrook AI works with for AI, data, web and integration projects.");

const stack = [
  ["AI and ML", ["Hosted and open large language models", "Embeddings and vector search", "scikit-learn", "PyTorch", "Speech services"]],
  ["Applications", ["Next.js", "React", "TypeScript", "Python", "FastAPI"]],
  ["Data", ["PostgreSQL", "Supabase", "pandas", "Plotly"]],
  ["Delivery", ["GitHub", "Vercel", "Hugging Face Spaces", "Automated tests"]],
] as const;

export default function TechnologyPage() {
  return (
    <>
      <PageHero title="Our technology" text="Well-supported tools, chosen per project. We avoid locking you into one model provider where we can." crumbs={[{ name: "Company", href: "/company" }, { name: "Our Technology", href: "/company/technology" }]} />
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">Technology stack</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map(([group, items]) => (
              <li key={group} className="surface p-6">
                <h3 className="h-card">{group}</h3>
                <ul className="mt-4 space-y-2">
                  {items.map((item) => (
                    <li key={item} className="tech-label rounded-md bg-soft px-2.5 py-2">{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading title="Capabilities" center className="mb-14" />
          <Capabilities />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
