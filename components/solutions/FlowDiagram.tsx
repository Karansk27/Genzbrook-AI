"use client";

import { Pause, Play } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { useOnScreen } from "@/hooks/useInView";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

export interface FlowStep {
  label: string;
  text?: string;
}

/** Connected stages with data travelling between them. Auto-plays, can be paused or clicked through. */
export function FlowDiagram({ steps, label }: { steps: FlowStep[]; label: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ref, visible] = useOnScreen<HTMLDivElement>("0px");
  const reduced = useReducedMotionPreference();
  const running = playing && visible && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % steps.length), 2400);
    return () => clearInterval(timer);
  }, [running, steps.length]);

  return (
    <div ref={ref}>
      <ol aria-label={label} className="flex flex-col items-stretch lg:flex-row">
        {steps.map((step, i) => (
          <Fragment key={`${step.label}-${i}`}>
            <li className="flex min-w-0 flex-1">
              <button
                type="button"
                aria-current={active === i ? "step" : undefined}
                onClick={() => {
                  setActive(i);
                  setPlaying(false);
                }}
                className={cn(
                  "w-full rounded-2xl border p-4 text-left transition duration-500",
                  active === i ? "border-blue bg-surface shadow-lift" : "border-line bg-surface/80 hover:border-blue/40",
                )}
              >
                <span className="flex items-center gap-2">
                  <span className={cn("size-3 shrink-0 rounded-full border-2 transition", active === i ? "border-teal bg-teal ring-4 ring-teal/25" : "border-blue bg-surface")} />
                  <span className="font-display text-sm font-bold">{step.label}</span>
                </span>
                {step.text && <span className="mt-2 block text-[0.82rem] leading-6 text-ink">{step.text}</span>}
              </button>
            </li>
            {i < steps.length - 1 && (
              <li aria-hidden="true" className="relative mx-auto h-7 w-0.5 shrink-0 self-center bg-line lg:h-0.5 lg:w-7">
                <span
                  className={cn("flow-dot absolute size-2 rounded-full bg-teal", active === i && running ? "flow-dot-on" : "opacity-0")}
                />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
      {!reduced && (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold hover:bg-mist"
        >
          {playing ? <Pause aria-hidden="true" className="size-3.5" /> : <Play aria-hidden="true" className="size-3.5" />}
          {playing ? "Pause animation" : "Play animation"}
        </button>
      )}
    </div>
  );
}
