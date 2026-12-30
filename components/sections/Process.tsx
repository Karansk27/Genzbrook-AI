"use client";

import { useEffect, useRef, useState } from "react";
import { processStages } from "@/content/site";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/** Six connected stages. The stream and the detail panel follow your scroll; selecting a stage pins it until you choose to follow the scroll again. */
export function Process() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const [progress, setProgress] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || !root.current) return;
    let kill = () => {};
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top 82%",
        end: "bottom 55%",
        scrub: true,
        onUpdate: (self) => setProgress(self.progress),
        onRefresh: (self) => setProgress(self.progress),
      });
      kill = () => trigger.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, [reduced]);

  const filled = reduced ? 1 : progress;
  const autoIndex = Math.min(processStages.length - 1, Math.round(progress * (processStages.length - 1)));
  const current = picked ?? autoIndex;
  const stage = processStages[current];

  return (
    <div ref={root}>
      <ol className="relative grid gap-3 lg:grid-cols-6 lg:gap-4">
        <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-line lg:bottom-auto lg:left-[8%] lg:right-[8%] lg:top-6 lg:h-0.5 lg:w-auto lg:translate-x-0">
          <span
            className="block h-full w-full origin-top bg-gradient-to-b from-blue to-teal lg:hidden"
            style={{ transform: `scaleY(${filled})` }}
          />
          <span
            className="hidden h-full w-full origin-left bg-gradient-to-r from-blue to-teal lg:block"
            style={{ transform: `scaleX(${filled})` }}
          />
        </span>
        {processStages.map((s, i) => {
          const reached = filled >= i / (processStages.length - 1) - 0.01;
          return (
            <li key={s.title} className="relative">
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-pressed={current === i}
                className="group flex w-full items-start gap-4 text-left lg:flex-col lg:items-center lg:text-center"
              >
                <span
                  className={cn(
                    "tech-label flex size-12 shrink-0 items-center justify-center rounded-full border-2 transition duration-500",
                    reached ? "border-blue bg-[#1a6fa6] text-white" : "border-line bg-surface text-ink",
                    current === i && "ring-4 ring-teal/35",
                  )}
                >
                  0{i + 1}
                </span>
                <span>
                  <span className="block font-display font-bold group-hover:text-link">{s.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-ink">{s.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" className="surface mt-10 flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display font-bold">What you receive: {stage.title}</p>
          {picked !== null && (
            <button type="button" onClick={() => setPicked(null)} className="mt-1 text-xs font-semibold text-link underline">Follow my scroll</button>
          )}
        </div>
        <ul className="flex flex-wrap gap-2">
          {stage.outputs.map((o) => (
            <li key={o} className="rounded-full border border-line bg-soft px-3.5 py-1.5 text-sm">{o}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
