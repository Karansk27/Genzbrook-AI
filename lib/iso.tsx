import type { ReactNode } from "react";

/**
 * Tiny isometric toolkit for the industry illustrations.
 * Ground coordinates are (u, v): +u runs down-right on screen, +v runs down-left, z is height.
 * Everything is plain SVG, so the artwork renders on the server and costs no JavaScript.
 */
export type UV = [number, number];
export type Origin = [number, number];

const COS = 0.866;
const SIN = 0.5;

export const ORIGIN: Origin = [160, 120];

export function proj(u: number, v: number, z = 0, o: Origin = ORIGIN): [number, number] {
  return [o[0] + (u - v) * COS, o[1] + (u + v) * SIN - z];
}

export const toPoints = (list: [number, number][]) => list.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

const hex = (c: string): [number, number, number] => {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export function mix(a: string, b: string, t: number) {
  const x = hex(a);
  const y = hex(b);
  const m = x.map((v, i) => Math.round(v + (y[i] - v) * t));
  return `#${m.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export interface Palette {
  name: string;
  top: [string, string];
  light: string;
  dark: string;
}

export const palettes = {
  blue: { name: "blue", top: ["#8fd0f4", "#4aa6dc"], light: "#3c97d3", dark: "#16588a" },
  teal: { name: "teal", top: ["#a2f0e6", "#4fd6c6"], light: "#2bc4b4", dark: "#13766e" },
  navy: { name: "navy", top: ["#4b7cab", "#2a5885"], light: "#1d4b78", dark: "#0b2a4a" },
  white: { name: "white", top: ["#ffffff", "#eef7fd"], light: "#e3f0f9", dark: "#b9d4e7" },
  sky: { name: "sky", top: ["#d6eefb", "#a9d9f3"], light: "#8cc7ea", dark: "#5e9cc6" },
} satisfies Record<string, Palette>;

/** Gradients and the soft shadow filter every scene shares. Ids are prefixed so scenes never collide. */
export function IsoDefs({ uid }: { uid: string }) {
  return (
    <defs>
      {Object.values(palettes).map((p) => (
        <linearGradient key={p.name} id={`${uid}-top-${p.name}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.top[0]} />
          <stop offset="1" stopColor={p.top[1]} />
        </linearGradient>
      ))}
      <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6fbff" />
        <stop offset="1" stopColor="#e4f1fa" />
      </linearGradient>
      <radialGradient id={`${uid}-shadow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#0b2a4a" stopOpacity="0.3" />
        <stop offset="1" stopColor="#0b2a4a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#2bc4b4" stopOpacity="0.34" />
        <stop offset="1" stopColor="#2bc4b4" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${uid}-orb`} cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#bdeeff" />
        <stop offset="0.45" stopColor="#3c97d3" />
        <stop offset="1" stopColor="#0f4a78" />
      </radialGradient>
      <radialGradient id={`${uid}-orb-teal`} cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#d4fff8" />
        <stop offset="0.5" stopColor="#2bc4b4" />
        <stop offset="1" stopColor="#0d6e66" />
      </radialGradient>
      <filter id={`${uid}-lift`} x="-30%" y="-30%" width="160%" height="190%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#0b2a4a" floodOpacity="0.16" />
      </filter>
    </defs>
  );
}

const area = (poly: UV[]) => poly.reduce((sum, [u, v], i) => sum + (u * poly[(i + 1) % poly.length][1] - poly[(i + 1) % poly.length][0] * v), 0);

/** An extruded polygon: visible side faces shaded by direction, then the lit top. */
export function Extrude({
  poly,
  h,
  z = 0,
  pal,
  uid,
  origin = ORIGIN,
  topFill,
  className,
}: {
  poly: UV[];
  h: number;
  z?: number;
  pal: Palette;
  uid: string;
  origin?: Origin;
  topFill?: string;
  className?: string;
}) {
  const sign = area(poly) > 0 ? 1 : -1;
  const sides = poly
    .map((p, i) => {
      const q = poly[(i + 1) % poly.length];
      const du = q[0] - p[0];
      const dv = q[1] - p[1];
      const len = Math.hypot(du, dv) || 1;
      const nu = (sign * dv) / len;
      const nv = (-sign * du) / len;
      return { p, q, nu, nv, depth: (p[0] + p[1] + q[0] + q[1]) / 2 };
    })
    .filter((s) => s.nu + s.nv > 0.001)
    .sort((a, b) => a.depth - b.depth);

  return (
    <g className={className}>
      {sides.map(({ p, q, nu, nv }, i) => {
        // 0 = faces +u (dark, right), 1 = faces +v (light, left).
        const t = Math.min(1, Math.max(0, 0.5 + (nv - nu) * 0.5));
        const quad: [number, number][] = [
          proj(p[0], p[1], z, origin),
          proj(q[0], q[1], z, origin),
          proj(q[0], q[1], z + h, origin),
          proj(p[0], p[1], z + h, origin),
        ];
        const fill = mix(pal.dark, pal.light, t);
        return <polygon key={i} points={toPoints(quad)} fill={fill} stroke={fill} strokeWidth="0.6" strokeLinejoin="round" />;
      })}
      <polygon
        points={toPoints(poly.map(([u, v]) => proj(u, v, z + h, origin)))}
        fill={topFill ?? `url(#${uid}-top-${pal.name})`}
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </g>
  );
}

export const rect = (u0: number, v0: number, u1: number, v1: number): UV[] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
];

export const box = (cu: number, cv: number, du: number, dv: number): UV[] => rect(cu - du / 2, cv - dv / 2, cu + du / 2, cv + dv / 2);

/** Regular polygon in ground space, handy for cylinders and caps. */
export const ngon = (cu: number, cv: number, r: number, n: number, rotate = 0): UV[] =>
  Array.from({ length: n }, (_, i) => {
    const a = rotate + (i / n) * Math.PI * 2;
    return [cu + Math.cos(a) * r, cv + Math.sin(a) * r];
  });

/**
 * Places flat artwork on a vertical wall. `wall="v"` is the left-facing wall (+v), `wall="u"` the right-facing one.
 * Children use local x along the wall and y upward.
 */
export function Wall({
  wall,
  at,
  children,
  origin = ORIGIN,
}: {
  wall: "u" | "v";
  at: [number, number, number];
  children: ReactNode;
  origin?: Origin;
}) {
  const [x, y] = proj(at[0], at[1], at[2], origin);
  const m = wall === "v" ? `matrix(${COS} ${SIN} 0 -1 ${x} ${y})` : `matrix(${-COS} ${SIN} 0 -1 ${x} ${y})`;
  return <g transform={m}>{children}</g>;
}

/** A ring on the ground plane, drawn as the ellipse a circle becomes in isometric view. */
export function GroundRing({
  r,
  z = 0,
  ...props
}: { r: number; z?: number } & Omit<React.SVGProps<SVGEllipseElement>, "r">) {
  const [cx, cy] = proj(0, 0, z);
  return <ellipse cx={cx} cy={cy} rx={r * 1.2247} ry={r * 0.7071} {...props} />;
}

/** A floating glass chip, the "interface fragment" that makes each scene read as software. */
export function Chip({
  x,
  y,
  w,
  h,
  uid,
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  uid: string;
  delay?: number;
  children?: ReactNode;
}) {
  return (
    <g className="ia-float" style={{ animationDelay: `${delay}s` }}>
      <g filter={`url(#${uid}-lift)`}>
        <rect x={x} y={y} width={w} height={h} rx={h * 0.3} fill="#fff" stroke="#d6e6f1" strokeWidth="1" />
      </g>
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}
