import type { Metadata } from "next";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { getIndustries } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/book-a-call", "Book a Call", "Request a consultation with Genzbrook AI to discuss your AI, automation or software project.");

const steps = ["Request a preferred time", "We confirm by email", "A short discovery conversation", "You receive suggested next steps"];

export default async function BookPage({ searchParams }: { searchParams: Promise<{ industry?: string }> }) {
  const { industry } = await searchParams;
  const match = (await getIndustries()).find((i) => i.slug === industry);
  const scheduler = process.env.NEXT_PUBLIC_SCHEDULING_URL;

  return (
    <>
      <PageHero title="Book a consultation" text="A conversation about your problem and whether AI is a sensible way to solve it." crumbs={[{ name: "Book a Call", href: "/book-a-call" }]} />
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <ol className="space-y-6">
            {steps.map((step, i) => (
              <li key={step} className="relative flex gap-4">
                {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-5 top-10 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-blue to-teal" />}
                <span className="tech-label relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-blue bg-surface">{i + 1}</span>
                <span className="pt-2 font-display font-bold">{step}</span>
              </li>
            ))}
          </ol>
          <div className="space-y-8">
            {scheduler && (
              <div className="surface p-4">
                <h2 className="px-3 pt-2 text-xl font-bold">Pick a slot directly</h2>
                <iframe src={scheduler} title="Scheduling calendar" className="mt-3 h-[38rem] w-full rounded-xl" loading="lazy" />
                <div className="p-3">
                  <ButtonLink href={scheduler} external variant="secondary" size="sm">Open the scheduler</ButtonLink>
                </div>
              </div>
            )}
            <div className="surface p-6 md:p-10">
              <h2 className="mb-6 text-2xl font-bold">{scheduler ? "Or send a request" : "Request a time"}</h2>
              <ConsultationForm defaultTopic={match ? `Industry consultation: ${match.title}. ` : undefined} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
