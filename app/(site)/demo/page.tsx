import type { Metadata } from "next";
import { DemoList } from "@/components/demo/DemoList";
import { DemoForm } from "@/components/forms/DemoForm";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { demos } from "@/content/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/demo", "Live Demo Lab", "Try Genzbrook AI demonstrations and see honestly which ones are connected.");

export default function DemoLabPage() {
  const live = demos.filter((d) => d.url).length;
  return (
    <>
      <PageHero
        title="Live Demo Lab"
        text={live ? `${live} of ${demos.length} demonstrations are connected right now.` : "No live demo is connected yet. Each page shows a scripted sample of the intended behaviour."}
        crumbs={[{ name: "Demo Lab", href: "/demo" }]}
      />
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">Demonstrations</h2>
          <DemoList />
        </div>
      </section>
      <section className="section bg-soft" id="request">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Request a demo" text="Tell us which one you care about and we will arrange a walkthrough." />
          <div className="surface p-6 md:p-9">
            <DemoForm demos={demos.map((d) => d.title)} />
          </div>
        </div>
      </section>
    </>
  );
}
