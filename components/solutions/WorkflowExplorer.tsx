"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { FlowDiagram } from "./FlowDiagram";

export function WorkflowExplorer({ items }: { items: { slug: string; title: string; headline: string; steps: string[] }[] }) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  if (!item) return null;
  return (
    <div>
      <div role="group" aria-label="Choose a workflow" className="mb-6 flex flex-wrap gap-2">
        {items.map((it, i) => (
          <button
            key={it.slug}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              i === index ? "border-blue bg-[#1a6fa6] text-white" : "border-line bg-surface hover:bg-mist",
            )}
          >
            {it.title}
          </button>
        ))}
      </div>
      <p className="mb-5 text-ink">{item.headline}</p>
      <FlowDiagram key={item.slug} label={`${item.title} workflow`} steps={item.steps.map((label) => ({ label }))} />
    </div>
  );
}
