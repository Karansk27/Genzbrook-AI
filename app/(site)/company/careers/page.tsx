import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSettings } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/company/careers", "Careers", "Careers at Genzbrook AI, an AI solutions and automation company: working with us and how to get in touch.");

const values = [
  ["Curiosity", "Ask why the problem exists before choosing a tool."],
  ["Care", "Think about the person on the receiving end of the system."],
  ["Candour", "Say what is not working, early."],
];

export default async function CareersPage() {
  const { email } = await getSettings();
  return (
    <>
      <PageHero title="Careers" text="We are an early-stage company. There are no open positions listed right now." crumbs={[{ name: "Company", href: "/company" }, { name: "Careers", href: "/company/careers" }]} />
      <section className="section">
        <div className="shell">
          <SectionHeading title="What we look for" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map(([title, text]) => (
              <li key={title} className="surface p-7">
                <h3 className="h-card">{title}</h3>
                <p className="mt-2 leading-7 text-ink">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 rounded-2xl bg-mist/70 p-6">
            {email ? (
              <>Interested in future openings? Write to <a href={`mailto:${email}?subject=Careers`} className="font-semibold text-link underline">{email}</a>.</>
            ) : (
              "A careers contact address has not been added yet."
            )}
          </p>
        </div>
      </section>
    </>
  );
}
