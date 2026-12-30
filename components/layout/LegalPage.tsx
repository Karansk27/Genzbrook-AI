import { PageHero } from "@/components/layout/PageHero";
import { legal, legalReviewed, legalUpdated } from "@/content/legal";

export function LegalPage({ kind }: { kind: keyof typeof legal }) {
  const page = legal[kind];
  return (
    <>
      <PageHero title={page.title} text={page.intro} crumbs={[{ name: page.title, href: `/${kind}` }]} />
      <article className="section">
        <div className="shell !max-w-3xl space-y-9">
          <p className="text-sm text-ink">Last updated {legalUpdated}</p>
          {!legalReviewed && (
            <p className="rounded-xl border border-dashed border-field bg-soft p-4 text-sm">Draft pending legal review.</p>
          )}
          {page.sections.map(([title, text]) => (
            <section key={title}>
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 leading-8 text-ink">{text}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
