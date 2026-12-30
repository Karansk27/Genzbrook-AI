"use client";

import { motion } from "motion/react";

export type GlyphKind = "intelligence" | "automation" | "engineering" | "data";

/** Small connected-node illustrations drawn in the style of the clusters on the logo. */
const glyphs: Record<GlyphKind, { nodes: [number, number, number][]; edges: [number, number][] }> = {
  intelligence: {
    nodes: [[10, 22, 4], [10, 58, 4], [46, 10, 4], [46, 40, 7], [46, 70, 4], [84, 24, 4], [84, 56, 5]],
    edges: [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6]],
  },
  automation: {
    nodes: [[14, 40, 5], [36, 12, 4], [70, 14, 7], [86, 46, 4], [62, 68, 5], [28, 66, 4]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
  },
  engineering: {
    nodes: [[14, 14, 5], [44, 14, 4], [44, 40, 7], [14, 40, 4], [80, 40, 4], [80, 68, 5], [44, 68, 4]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5], [5, 6], [6, 2]],
  },
  data: {
    nodes: [[10, 66, 4], [28, 50, 4], [44, 58, 5], [60, 30, 4], [74, 40, 4], [90, 10, 7]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
  },
};

export function NodeGlyph({ kind }: { kind: GlyphKind }) {
  const { nodes, edges } = glyphs[kind];
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" className="h-20 w-25 overflow-visible">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          data-reveal
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="#1F7FBF"
          strokeOpacity={0.55}
          strokeWidth={1.4}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.09 }}
        />
      ))}
      {nodes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={r > 5 ? "#2BC4B4" : "#fff"} stroke={r > 5 ? "#2BC4B4" : "#1F7FBF"} strokeWidth={2} />
      ))}
    </svg>
  );
}
