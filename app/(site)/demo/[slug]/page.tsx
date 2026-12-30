import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoForm } from "@/components/forms/DemoForm";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { demos } from "@/content/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => demos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const demo = demos.find((d) => d.slug === slug);
  return demo ? pageMetadata(`/demo/${demo.slug}`, `${demo.title} demo`, demo.text) : {};
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const demo = demos.find((d) => d.slug === slug);
  if (!demo) notFound();

  return (
    <>
      <PageHero
        title={demo.title}
        text={demo.text}
        crumbs={[
          { name: "Demo Lab", href: "/demo" },
          { name: demo.title, href: `/demo/${demo.slug}` },
        ]}
      >
        <Badge tone={demo.url ? "Live" : "Concept"}>{demo.url ? "Live" : "Not connected yet"}</Badge>
        {demo.url && <ButtonLink href={demo.url} external variant="secondary">Open in a new tab</ButtonLink>}
      </PageHero>

      <section className="section">
        <div className="shell max-w-5xl">
          {demo.url ? (
            <>
              <h2 className="sr-only">Live demonstration</h2>
              <iframe
                src={demo.url}
                title={`${demo.title} live demonstration`}
                className="surface h-[75vh] min-h-[32rem] w-full"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
                allow="microphone"
                loading="lazy"
              />
              <p className="mt-3 text-sm text-ink">Please use sample information only. Do not enter personal, medical or financial details.</p>
            </>
          ) : (
            <div className="surface p-6 md:p-9">
              <h2 className="text-2xl font-bold">Scripted sample</h2>
              <p className="mt-2 text-sm text-ink">No AI model is running here. This shows the behaviour the demo is meant to have once its backend is connected.</p>
              <div className="mt-7 flex flex-col gap-3">
                <p className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-soft px-4 py-3 text-sm leading-6"><span className="sr-only">Visitor: </span>{demo.sample[0]}</p>
                <p className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-[#1a6fa6] px-4 py-3 text-sm leading-6 text-white"><span className="sr-only">Assistant: </span>{demo.sample[1]}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-soft">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Want a walkthrough?" text="Request a session using your own kind of questions." />
          <div className="surface p-6 md:p-9">
            <DemoForm demos={demos.map((d) => d.title)} defaultDemo={demo.title} />
          </div>
        </div>
      </section>
    </>
  );
}
