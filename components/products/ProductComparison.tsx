"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";
import type { Product } from "@/types/content";

export function ProductComparison({ products, industryNames }: { products: Product[]; industryNames: Record<string, string> }) {
  const [selected, setSelected] = useState(() => products.slice(0, 3).map((p) => p.slug));
  const chosen = products.filter((p) => selected.includes(p.slug));

  const toggle = (slug: string) =>
    setSelected((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : list.length >= 3 ? list : [...list, slug]));

  const list = (items: string[]) => (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <Check aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-teal" />
          {item}
        </li>
      ))}
    </ul>
  );

  const rows: [string, (p: Product) => React.ReactNode][] = [
    ["Status", (p) => <Badge>{p.availability}</Badge>],
    ["What it is", (p) => p.summary],
    ["Key features", (p) => list(p.features)],
    ["Benefits", (p) => list(p.benefits)],
    ["Use cases", (p) => list(p.useCases)],
    ["Industries", (p) => p.industries.map((s) => industryNames[s] ?? s).join(", ")],
  ];

  return (
    <div>
      <fieldset>
        <legend className="font-display font-bold">Choose up to three products</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {products.map((p) => {
            const on = selected.includes(p.slug);
            return (
              <label
                key={p.slug}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue",
                  on ? "border-blue bg-[#1a6fa6] text-white" : "border-line hover:bg-mist",
                  !on && selected.length >= 3 && "cursor-not-allowed opacity-50",
                )}
              >
                <input type="checkbox" className="sr-only" checked={on} disabled={!on && selected.length >= 3} onChange={() => toggle(p.slug)} />
                {p.title}
              </label>
            );
          })}
        </div>
      </fieldset>

      {chosen.length === 0 ? (
        <p className="surface mt-8 p-8 text-ink">Select a product above to compare.</p>
      ) : (
        <div className="surface mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Product comparison table">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm leading-6">
            <thead>
              <tr className="border-b border-line bg-soft">
                <th scope="col" className="w-36 p-4"><span className="sr-only">Attribute</span></th>
                {chosen.map((p) => (
                  <th key={p.slug} scope="col" className="p-4 align-bottom font-display text-base">
                    <Link href={`/products/${p.slug}`} className="hover:text-link">{p.title}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, render]) => (
                <tr key={label} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 align-top font-semibold">{label}</th>
                  {chosen.map((p) => (
                    <td key={p.slug} className="p-4 align-top">{render(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
