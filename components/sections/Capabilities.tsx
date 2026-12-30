"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { capabilityIcons, FallbackIcon } from "@/components/ui/Icon";
import { capabilities } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import mark from "@/public/brand/genzbrook-mark.png";

/** Twelve capabilities wired into the Genzbrook mark. Hover or focus one to trace its connection. */
export function Capabilities() {
  const [active, setActive] = useState<number | null>(null);
  const half = Math.ceil(capabilities.length / 2);

  const item = (name: string, i: number, right: boolean) => {
    const Icon = capabilityIcons[name] ?? FallbackIcon;
    return (
      <li
        key={name}
        tabIndex={0}
        onPointerEnter={() => setActive(i)}
        onPointerLeave={() => setActive(null)}
        onFocus={() => setActive(i)}
        onBlur={() => setActive(null)}
        className={cn(
          "flex min-h-16 flex-col items-start gap-2 rounded-2xl border bg-surface p-3 text-[0.82rem] font-semibold transition sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:text-sm",
          active === i ? "border-blue shadow-lift" : "border-line shadow-card",
          right ? "" : "md:items-end md:text-right lg:flex-row-reverse lg:items-center",
        )}
      >
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl transition", active === i ? "bg-[#1a6fa6] text-white" : "bg-mist text-link")}>
          <Icon aria-hidden="true" className="size-[1.15rem]" />
        </span>
        {name}
      </li>
    );
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_minmax(10rem,0.9fr)_1fr] md:gap-0">
      <ul className="grid content-stretch gap-3 md:grid-rows-6">{capabilities.slice(0, half).map((c, i) => item(c, i, false))}</ul>
      <div aria-hidden="true" className="relative hidden md:block">
        <svg viewBox="0 0 100 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
          {capabilities.map((name, i) => {
            const right = i >= half;
            const y = ((i % half) + 0.5) * (600 / half);
            const d = right ? `M100 ${y} C 70 ${y}, 80 300, 50 300` : `M0 ${y} C 30 ${y}, 20 300, 50 300`;
            return (
              <g key={name}>
                <motion.path
                  data-reveal
                  d={d}
                  stroke={active === i ? "#2BC4B4" : "#1F7FBF"}
                  strokeOpacity={active === i ? 1 : 0.25}
                  strokeWidth={active === i ? 2.5 : 1.2}
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: (i % half) * 0.08 }}
                />
                <path d={d} className="flow-dash" style={{ animationDelay: `${i * -0.7}s` }} stroke="#2BC4B4" strokeOpacity={0.55} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
              </g>
            );
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface shadow-lift lg:size-36">
          <Image src={mark} alt="" className="w-16 lg:w-20" sizes="80px" />
        </div>
      </div>
      <ul className="grid content-stretch gap-3 md:grid-rows-6">{capabilities.slice(half).map((c, i) => item(c, i + half, true))}</ul>
    </div>
  );
}
