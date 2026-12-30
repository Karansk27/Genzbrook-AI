import type { Metadata } from "next";
import Link from "next/link";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { navigation } from "@/config/navigation";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/resources", "Resources", "Blog, case studies, AI guides, FAQs and documentation from Genzbrook AI.");

export default function ResourcesPage() {
  const links = navigation.find((g) => g.label === "Resources")!.links;
  return (
    <>
      <PageHero title="Resources" text="Plain-language material to help you make better decisions about AI." crumbs={[{ name: "Resources", href: "/resources" }]} />
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">All resources</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((l) => (
              <li key={l.href} className="relative">
                <SpotlightCard className="h-full p-7">
                  <h3 className="h-card">
                    <Link href={l.href} className="after:absolute after:inset-0">{l.label}</Link>
                  </h3>
                  <p className="mt-2 text-ink">{l.hint}</p>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
