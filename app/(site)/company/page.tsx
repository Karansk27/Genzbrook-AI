import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { About } from "@/components/sections/About";
import { Why } from "@/components/sections/Why";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSettings } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";
import mark from "@/public/brand/genzbrook-mark.png";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/company", "About Us", "Genzbrook AI is an emerging AI technology company serving businesses in India and internationally.");

const identity = [
  ["The stream", "Intelligence should move through a business the way water moves: continuously, finding the practical path."],
  ["The letter G", "Genzbrook, drawn as one flowing form so the parts never feel bolted together."],
  ["The nodes", "People, data and systems, useful only when they are connected."],
];

export default async function CompanyPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero title="Flowing Intelligence." text={settings.whoWeAre} crumbs={[{ name: "About Us", href: "/company" }]}>
        <ButtonLink href="/company/approach">Our approach</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
      </PageHero>
      <About settings={settings} />
      <section className="section">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="flex justify-center rounded-[2rem] bg-[radial-gradient(circle,var(--c-mist),var(--c-surface)_72%)] py-14">
            <Image src={mark} alt="The Genzbrook AI mark: a flowing G with connected nodes" className="drift w-56" />
          </div>
          <div>
            <SectionHeading title="What our mark means" />
            <dl className="mt-8 space-y-6">
              {identity.map(([term, text]) => (
                <div key={term} className="border-t border-line pt-5">
                  <dt className="h-card">{term}</dt>
                  <dd className="mt-2 leading-7 text-ink">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <Why />
      <CtaBand />
    </>
  );
}
