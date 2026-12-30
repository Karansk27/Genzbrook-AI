"use client";

import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { Faq } from "@/types/content";

export function FaqSearch({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(faqs.map((f) => f.category))];
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = faqs.filter(
    (f) => (category === "All" || f.category === category) && terms.every((t) => `${f.title} ${f.summary}`.toLowerCase().includes(t)),
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative">
        <Search aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink" />
        <label htmlFor="faq-search" className="sr-only">Search questions</label>
        <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions" className="field !pl-12" />
      </div>
      <div role="group" aria-label="Categories" className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={cn("rounded-full border px-4 py-2 text-sm font-medium", category === c ? "border-blue bg-[#1a6fa6] text-white" : "border-line hover:bg-mist")}>
            {c}
          </button>
        ))}
      </div>
      <p role="status" className="mt-6 text-sm text-ink">{results.length} {results.length === 1 ? "question" : "questions"}</p>
      <div className="mt-3 space-y-3">
        {results.map((f) => (
          <details key={f.slug} className="surface group !rounded-2xl">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
              {f.title}
              <Plus aria-hidden="true" className="size-5 shrink-0 text-link transition-transform group-open:rotate-45" />
            </summary>
            <p className="px-5 pb-5 leading-7 text-ink">{f.summary}</p>
          </details>
        ))}
        {results.length === 0 && <p className="surface p-6 text-ink">No match. Try fewer words, or send us your question from the contact page.</p>}
      </div>
    </div>
  );
}
