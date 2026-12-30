import type { Metadata } from "next";
import { IndustryGrid } from "@/components/industries/IndustryGrid";
import { AskGenzbrook } from "@/components/assistant/AskGenzbrook";
import { CtaBand } from "@/components/layout/CtaBand";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Why } from "@/components/sections/Why";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brand } from "@/content/site";
import { getIndustries, getSettings } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/", `${brand.name} | ${brand.descriptor}`, brand.description);

export default async function HomePage() {
  const [settings, industries] = await Promise.all([getSettings(), getIndustries()]);

  return (
    <>
      <Hero settings={settings} />
      <WhatWeDo />
      <About settings={settings} />

      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading titleKey="home.industries.title" textKey="home.industries.text" center className="mb-14" />
          <IndustryGrid industries={industries} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading titleKey="home.capabilities.title" textKey="home.capabilities.text" center className="mb-14" />
          <Capabilities />
        </div>
      </section>

      <section className="section bg-soft">
        <div className="shell">
          <SectionHeading titleKey="home.process.title" textKey="home.process.text" className="mb-14" />
          <Process />
        </div>
      </section>

      <Why />

      <CtaBand />

      <AskGenzbrook />
    </>
  );
}
