"use client";

import { RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { Scenario } from "@/types/content";

/** Scripted walkthroughs. Deliberately not presented as a live model. */
export function ScenarioExplorer({ scenarios }: { scenarios: Scenario[] }) {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const scenario = scenarios[index];
  if (!scenario) return null;

  const appear = (delay: number) => ({
    "data-reveal": true,
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.35 },
  });

  return (
    <div className="grid gap-5 lg:grid-cols-[18rem_1fr]">
      <div role="group" aria-label="Sample scenarios" className="flex flex-col gap-2">
        {scenarios.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setRun((r) => r + 1);
            }}
            className={cn("rounded-xl border p-4 text-left text-sm font-semibold transition", i === index ? "border-blue bg-surface shadow-card" : "border-line hover:bg-surface")}
          >
            {s.title}
          </button>
        ))}
        <p className="mt-2 text-xs leading-5 text-ink">
          These are scripted examples to show the intended behaviour. No AI model is running on this page.
        </p>
      </div>

      <div className="surface flex min-h-80 flex-col p-5 md:p-7">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <p className="tech-label text-ink">Sample conversation</p>
          <button type="button" onClick={() => setRun((r) => r + 1)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-link hover:bg-mist">
            <RotateCcw aria-hidden="true" className="size-3.5" /> Replay
          </button>
        </div>
        <div key={`${index}-${run}`} aria-live="polite" className="mt-5 flex flex-1 flex-col gap-3">
          <motion.p {...appear(0.1)} className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-soft px-4 py-3 text-sm leading-6">
            <span className="sr-only">Customer: </span>
            {scenario.customer}
          </motion.p>
          <motion.p {...appear(0.9)} className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-[#1a6fa6] px-4 py-3 text-sm leading-6 text-white">
            <span className="sr-only">Assistant: </span>
            {scenario.assistant}
          </motion.p>
          <motion.p {...appear(1.8)} className="mt-auto rounded-xl border border-dashed border-teal/50 bg-tint px-4 py-3 text-sm leading-6">
            <strong className="font-semibold">Behind the scenes: </strong>
            {scenario.handoff}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
