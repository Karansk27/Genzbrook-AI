import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { brand } from "@/content/site";
import { glossary } from "@/content/glossary";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/resources/glossary", "AI Glossary", "Plain-English definitions of AI terms: agents, RAG, embeddings, large language models, tokens, guardrails and more.");

export default function GlossaryPage() {
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  const groups = new Map<string, typeof sorted>();
  for (const term of sorted) {
    const letter = term.term[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), term]);
  }

  return (
    <>
      <PageHero
        title="AI glossary"
        text="Plain-English definitions of the terms we use with clients, so every conversation starts from the same meaning."
        crumbs={[
          { name: "Resources", href: "/resources" },
          { name: "AI Glossary", href: "/resources/glossary" },
        ]}
      />

      <section className="section">
        <div className="shell">
          <nav aria-label="Jump to letter" className="flex flex-wrap gap-2">
            {[...groups.keys()].map((letter) => (
              <a key={letter} href={`#letter-${letter}`} className="tech-label inline-flex size-9 items-center justify-center rounded-full border border-line hover:border-blue hover:text-link">
                {letter}
              </a>
            ))}
          </nav>

          <div className="mt-14 space-y-14">
            {[...groups.entries()].map(([letter, terms]) => (
              <div key={letter}>
                <h2 id={`letter-${letter}`} className="h-card scroll-mt-28 text-link">{letter}</h2>
                <dl className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
                  {terms.map((t) => (
                    <div key={t.slug} id={t.slug} className="scroll-mt-28 border-t border-line pt-6">
                      <dt className="font-display text-lg font-bold">{t.term}</dt>
                      <dd className="mt-2 leading-7 text-ink">{t.definition}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need these ideas applied to your work?"
        text="Tell us which term matters most to your team. We will explain what it would mean in practice."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          name: `${brand.name} AI glossary`,
          url: `${brand.url}/resources/glossary`,
          hasDefinedTerm: sorted.map((t) => ({
            "@type": "DefinedTerm",
            name: t.term,
            description: t.definition,
            url: `${brand.url}/resources/glossary#${t.slug}`,
          })),
        }}
      />
    </>
  );
}
