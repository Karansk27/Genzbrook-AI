import type { Metadata } from "next";
import Link from "next/link";
import { ProjectForm } from "@/components/forms/ProjectForm";
import { PageHero } from "@/components/layout/PageHero";
import { getIndustries, getSettings, getSolutions } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/contact", "Contact", "Send Genzbrook AI a project enquiry about AI solutions, automation, chatbots or data work.");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const [{ service }, industries, solutions, settings] = await Promise.all([searchParams, getIndustries(), getSolutions(), getSettings()]);
  const services = solutions.map((s) => s.title);
  // Only accept a preselected service that is a short, plain string.
  const requested = typeof service === "string" ? service.slice(0, 80) : undefined;
  if (requested && !services.includes(requested)) services.push(requested);

  return (
    <>
      <PageHero title="Start a project" text="Tell us what you are trying to improve. A few honest sentences are enough." crumbs={[{ name: "Contact", href: "/contact" }]} />
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="surface p-6 md:p-10">
            <h2 className="mb-6 text-2xl font-bold">Project enquiry</h2>
            <ProjectForm industries={industries.map((i) => i.title)} services={services} defaults={{ service: requested }} />
          </div>
          <aside className="space-y-5">
            <div className="rounded-3xl bg-mist/70 p-7">
              <h2 className="h-card">Contact details</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Email", settings.email, `mailto:${settings.email}`],
                  ["Phone", settings.phone, `tel:${settings.phone.replace(/[^+\d]/g, "")}`],
                ].map(([label, value, href]) => (
                  <div key={label}>
                    <dt className="font-semibold">{label}</dt>
                    <dd>{value ? <a href={href} className="break-all text-link underline">{value}</a> : <span className="text-ink">Not added yet</span>}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-line p-7">
              <h2 className="h-card">Prefer to talk?</h2>
              <p className="mt-2 text-sm leading-6 text-ink">Pick a preferred date and time for a consultation.</p>
              <Link href="/book-a-call" className="mt-4 inline-block text-sm font-semibold text-link">Book a call</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
