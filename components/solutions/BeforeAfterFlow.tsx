"use client";

import { motion } from "motion/react";

/** Two lanes that draw in as they scroll into view: the manual process, then the same work with the system. */
export function BeforeAfterFlow({ before, after }: { before: string[]; after: string[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Lane title="Typical manual process" steps={before} tone="before" />
      <Lane title="With Genzbrook AI" steps={after} tone="after" />
    </div>
  );
}

function Lane({ title, steps, tone }: { title: string; steps: string[]; tone: "before" | "after" }) {
  const after = tone === "after";
  return (
    <div className="surface p-6 md:p-8">
      <p className={after ? "tech-label text-link" : "tech-label text-ink"}>{title}</p>
      <ol className="relative mt-7 space-y-5">
        <span aria-hidden="true" className="absolute bottom-4 left-4 top-4 w-px overflow-hidden bg-line">
          <motion.span
            className={after ? "block h-full w-full bg-gradient-to-b from-blue to-teal" : "block h-full w-full bg-field"}
            style={{ transformOrigin: "top" }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </span>
        {steps.map((step, i) => (
          <motion.li
            key={step}
            className="relative flex gap-4"
            initial={{ opacity: 0, x: after ? 14 : -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.22, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span
              className={
                after
                  ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1a6fa6] text-xs font-bold text-white"
                  : "flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-soft text-xs font-bold text-ink"
              }
            >
              {i + 1}
            </span>
            <span className={after ? "pt-1 leading-7" : "pt-1 leading-7 text-ink"}>{step}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
