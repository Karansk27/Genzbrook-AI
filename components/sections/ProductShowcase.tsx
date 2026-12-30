"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProductPreview } from "@/components/products/ProductPreview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { liveDemoUrl } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import type { Product } from "@/types/content";

export function ProductShowcase({ products, industryNames }: { products: Product[]; industryNames: Record<string, string> }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const product = products[index];
  if (!product) return <p className="lead">No products are published yet.</p>;

  const onKey = (e: React.KeyboardEvent) => {
    const step = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + products.length) % products.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[19rem_1fr]">
      <div role="tablist" aria-label="Products" aria-orientation="vertical" onKeyDown={onKey} className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {products.map((p, i) => (
          <button
            key={p.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${p.slug}`}
            aria-selected={i === index}
            aria-controls="product-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={cn(
              "w-64 shrink-0 snap-start rounded-2xl border p-4 text-left transition lg:w-full",
              i === index ? "border-blue/40 bg-surface shadow-card" : "border-transparent hover:bg-surface/70",
            )}
          >
            <span className="block font-display text-[0.95rem] font-bold leading-snug">{p.title}</span>
            <Badge className="mt-2.5">{p.availability}</Badge>
          </button>
        ))}
      </div>

      <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${product.slug}`} className="surface min-w-0 p-5 md:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="grid gap-8 xl:grid-cols-2"
          >
            <div>
              <h3 className="font-display text-2xl font-bold">{product.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-7 text-ink">{product.summary}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                {[
                  ["Key features", product.features.slice(0, 4)],
                  ["Benefits", product.benefits.slice(0, 3)],
                ].map(([heading, list]) => (
                  <div key={heading as string}>
                    <h4 className="text-sm font-bold">{heading as string}</h4>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink">
                      {(list as string[]).map((item) => (
                        <li key={item} className="flex gap-2">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <h4 className="mt-6 text-sm font-bold">Industries</h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.industries.map((slug) => (
                  <li key={slug}>
                    <Link href={`/industries/${slug}`} className="inline-block rounded-full bg-soft px-3 py-1 text-xs hover:bg-mist hover:text-link">
                      {industryNames[slug] ?? slug}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <ProductPreview kind={product.preview} image={product.image} title={product.title} />
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={`/products/${product.slug}`}>Learn More</ButtonLink>
                {liveDemoUrl(product.demoSlug) && (
                  <ButtonLink href={`/demo/${product.demoSlug}`} variant="secondary">Live Demo</ButtonLink>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
