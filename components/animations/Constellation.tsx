"use client";

import { motion } from "motion/react";
import { getShape, project } from "@/lib/shapes";
import type { ShapeKey } from "@/types/content";
import { cn } from "@/lib/utils/cn";

/** SVG artwork of an industry constellation: lines draw in, then nodes light up. */
export function Constellation({ shape, className, label }: { shape: ShapeKey; className?: string; label?: string }) {
  const { nodes, edges } = getShape(shape);
  const points = nodes.map((n) => project(n));
  const f = (v: number) => (v * 50).toFixed(2);

  return (
    <svg
      viewBox="-76 -64 152 128"
      className={cn("h-full w-full", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g stroke="#1F7FBF" strokeLinecap="round">
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            data-reveal
            x1={f(points[a].x)}
            y1={f(points[a].y)}
            x2={f(points[b].x)}
            y2={f(points[b].y)}
            strokeWidth={0.9}
            strokeOpacity={0.25 + Math.max(0, Math.min(1, points[a].depth + 0.6)) * 0.45}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 30) * 0.025 }}
          />
        ))}
      </g>
      {points.map((p, i) => (
        <circle
          key={i}
          cx={f(p.x)}
          cy={f(p.y)}
          r={i % 7 === 0 ? 2.7 : 1.55}
          fill={i % 7 === 0 || nodes[i][2] > 0.44 ? "#2BC4B4" : "#1F7FBF"}
          className={i % 7 === 0 ? "pulse-node" : undefined}
          style={{ animationDelay: `${(i % 5) * 0.5}s` }}
        />
      ))}
    </svg>
  );
}
