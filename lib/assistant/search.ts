/**
 * "Ask Genzbrook" retrieval. It only ever reads our own published content and returns links to it.
 * It is deliberately simple: keyword matching with title weighting, so every answer can be traced to a page.
 */

export interface Doc {
  title: string;
  url: string;
  summary: string;
  /** Searchable text. Never shown to the visitor, only matched. */
  text: string;
}

const STOP = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for", "from", "how", "i", "if", "in", "is", "it",
  "me", "my", "of", "on", "or", "our", "out", "that", "the", "this", "to", "we", "what", "when", "where", "which", "who",
  "why", "will", "with", "you", "your", "about", "any", "there", "have", "has", "am", "would", "could", "should",
]);

export function tokenize(input: string): string[] {
  return (input.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).filter((w) => w.length > 1 && !STOP.has(w));
}

const matches = (word: string, term: string) => word === term || (term.length >= 4 && word.startsWith(term));

export function search(query: string, docs: Doc[], limit = 3): { doc: Doc; score: number }[] {
  const terms = [...new Set(tokenize(query))].slice(0, 12);
  if (terms.length === 0) return [];

  return docs
    .map((doc) => {
      const titleWords = tokenize(doc.title);
      const bodyWords = tokenize(doc.text);
      let score = 0;
      for (const term of terms) {
        if (titleWords.some((w) => matches(w, term))) score += 3;
        score += Math.min(bodyWords.filter((w) => matches(w, term)).length, 3);
      }
      return { doc, score };
    })
    .filter((r) => r.score >= 2)
    .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title))
    .slice(0, limit);
}

type Titled = { title: string; summary: string };

export function buildDocs(input: {
  faqs: (Titled & { slug: string; category: string })[];
  solutions: (Titled & { slug: string; what: string; problems: string[]; capabilities: { title: string; text: string }[] })[];
  products: (Titled & { slug: string; description: string; features: string[]; useCases: string[] })[];
  industries: (Titled & { slug: string; headline: string; challenges: { title: string; text: string }[] })[];
  glossary: { term: string; slug: string; definition: string }[];
}): Doc[] {
  return [
    ...input.faqs.map((f) => ({ title: f.title, url: "/resources/faqs", summary: f.summary, text: `${f.category} ${f.summary}` })),
    ...input.solutions.map((s) => ({
      title: s.title,
      url: `/solutions/${s.slug}`,
      summary: s.summary,
      text: [s.summary, s.what, ...s.problems, ...s.capabilities.map((c) => `${c.title} ${c.text}`)].join(" "),
    })),
    ...input.products.map((p) => ({
      title: p.title,
      url: `/products/${p.slug}`,
      summary: p.summary,
      text: [p.summary, p.description, ...p.features, ...p.useCases].join(" "),
    })),
    ...input.industries.map((i) => ({
      title: i.title,
      url: `/industries/${i.slug}`,
      summary: i.summary,
      text: [i.summary, i.headline, ...i.challenges.map((c) => `${c.title} ${c.text}`)].join(" "),
    })),
    ...input.glossary.map((g) => ({ title: g.term, url: `/resources/glossary#${g.slug}`, summary: g.definition, text: g.definition })),
  ];
}
