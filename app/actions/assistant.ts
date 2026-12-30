"use server";

import { glossary } from "@/content/glossary";
import { getFaqs, getIndustries, getProducts, getSolutions } from "@/lib/content/repository";
import { buildDocs, search } from "@/lib/assistant/search";

export interface AssistantResult {
  title: string;
  url: string;
  summary: string;
}

/** Answers come only from published site content. Input is length-limited; output is at most three links. */
export async function askAssistant(query: string): Promise<AssistantResult[]> {
  const question = String(query ?? "").slice(0, 200);
  const [faqs, solutions, products, industries] = await Promise.all([getFaqs(), getSolutions(), getProducts(), getIndustries()]);
  const docs = buildDocs({ faqs, solutions, products, industries, glossary });
  return search(question, docs).map(({ doc }) => ({ title: doc.title, url: doc.url, summary: doc.summary }));
}
