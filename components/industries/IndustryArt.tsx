import type { ReactNode } from "react";
import {
  box, Chip, Extrude, GroundRing, IsoDefs, ngon, palettes, proj, rect, toPoints, Wall, type UV,
} from "@/lib/iso";
import type { ShapeKey } from "@/types/content";

/**
 * Isometric illustrations for the eight industries. Pure SVG with CSS motion (see "ia-*" in globals.css),
 * so they render on the server, stay sharp at any size and stop moving for reduced-motion visitors.
 */

const Z = 7; // top of the platform

function Stage({ uid, children }: { uid: string; children: ReactNode }) {
  const [cx, cy] = proj(0, 0, Z);
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className="h-full w-full">
      <IsoDefs uid={uid} />
      <defs>
        <pattern id={`${uid}-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#1f7fbf" opacity="0.2" />
        </pattern>
        <radialGradient id={`${uid}-fade`} cx="0.5" cy="0.5" r="0.6">
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${uid}-mask`}>
          <rect width="320" height="200" fill={`url(#${uid}-fade)`} />
        </mask>
      </defs>
      <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
      <rect width="320" height="200" fill={`url(#${uid}-dots)`} mask={`url(#${uid}-mask)`} />
      <circle cx="274" cy="26" r="76" fill="#2bc4b4" opacity="0.09" />
      <circle cx="32" cy="178" r="88" fill="#1f7fbf" opacity="0.08" />
      <g className="ia">
        <ellipse cx={cx} cy={cy + 60} rx="100" ry="11" fill={`url(#${uid}-shadow)`} opacity="0.7" />
        <Extrude poly={box(0, 0, 124, 124)} h={Z} pal={palettes.white} uid={uid} />
        <GroundRing r={52} z={Z} fill="none" stroke="#2bc4b4" strokeOpacity="0.5" strokeWidth="1" className="ia-dash" />
        <GroundRing r={38} z={Z} fill="none" stroke="#1f7fbf" strokeOpacity="0.22" strokeWidth="1" />
        {children}
      </g>
    </svg>
  );
}

/* Shared icon bits for the chips. */
const Check = ({ x, y, r = 7 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#2bc4b4" />
    <path d={`M${x - r * 0.45} ${y} l${r * 0.32} ${r * 0.34} l${r * 0.62} -${r * 0.7}`} stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Lines = ({ x, y, w = 40 }: { x: number; y: number; w?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height="4.5" rx="2.25" fill="#0b2a4a" opacity="0.82" />
    <rect x={x} y={y + 9} width={w * 0.62} height="3.5" rx="1.75" fill="#a6bfd1" />
  </g>
);
const Pin = ({ x, y, s = 1, fill = "#2bc4b4" }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -11 C5.5 -11 9 -7 9 -3.2 C9 3.2 0 12 0 12 C0 12 -9 3.2 -9 -3.2 C-9 -7 -5.5 -11 0 -11Z" fill={fill} />
    <circle cx="0" cy="-3.4" r="3.2" fill="#fff" />
  </g>
);
const Dot = ({ x, y, r = 3, fill = "#2bc4b4", ping = false }: { x: number; y: number; r?: number; fill?: string; ping?: boolean }) => (
  <g>
    {ping && <circle cx={x} cy={y} r={r * 2.4} fill={fill} opacity="0.35" className="ia-ping" />}
    <circle cx={x} cy={y} r={r} fill={fill} />
  </g>
);

/* ------------------------------------------------------------------ Healthcare */
const cross: UV[] = [
  [-12, -33], [12, -33], [12, -12], [33, -12], [33, 12], [12, 12], [12, 33], [-12, 33], [-12, 12], [-33, 12], [-33, -12], [-12, -12],
];

function Healthcare({ uid }: { uid: string }) {
  const [gx, gy] = proj(0, 0, 36);
  return (
    <Stage uid={uid}>
      <ellipse cx={gx} cy={gy + 6} rx="64" ry="48" fill={`url(#${uid}-glow)`} />
      <ellipse cx={gx} cy={proj(0, 0, Z)[1] + 8} rx="44" ry="21" fill={`url(#${uid}-shadow)`} />
      <Extrude poly={box(0, 0, 84, 84)} h={5} z={Z} pal={palettes.navy} uid={uid} />
      <g className="ia-bob">
        <Extrude poly={cross} h={24} z={Z + 5} pal={palettes.teal} uid={uid} />
      </g>
      <GroundRing r={46} z={Z} fill="none" stroke="#2bc4b4" strokeWidth="1.4" className="ia-ping" />
      <Chip x={20} y={34} w={96} h={36} uid={uid}>
        <Check x={19} y={18} r={8.5} />
        <Lines x={34} y={10} w={50} />
      </Chip>
      <Chip x={208} y={92} w={92} h={38} uid={uid} delay={1.6}>
        <path d="M10 20 H26 L32 8 L41 31 L48 13 L53 20 H82" fill="none" stroke="#2bc4b4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="ia-trace" pathLength={120} />
      </Chip>
      <Dot x={250} y={40} r={3.2} ping />
      <Dot x={54} y={140} r={2.6} fill="#1f7fbf" />
    </Stage>
  );
}

/* ------------------------------------------------------------------ Finance */
function Finance({ uid }: { uid: string }) {
  const bars = [
    { u: -39, h: 16, pal: palettes.blue },
    { u: -13, h: 28, pal: palettes.blue },
    { u: 13, h: 42, pal: palettes.navy },
    { u: 39, h: 58, pal: palettes.teal },
  ];
  const a = proj(-39, 0, Z + 30);
  const b = proj(-13, 0, Z + 42);
  const c = proj(13, 0, Z + 56);
  const d = proj(39, 0, Z + 76);
  return (
    <Stage uid={uid}>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 4} rx="82" ry="28" fill={`url(#${uid}-shadow)`} />
      {bars.map(({ u, h, pal }, i) => (
        <g key={u} className="ia-bar" style={{ animationDelay: `${i * 0.35}s` }}>
          <Extrude poly={box(u, 0, 18, 18)} h={h} z={Z} pal={pal} uid={uid} />
        </g>
      ))}
      <path
        d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]} L${d[0]} ${d[1]}`}
        fill="none" stroke="#2bc4b4" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="ia-dash"
      />
      {[a, b, c].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#fff" stroke="#2bc4b4" strokeWidth="1.8" />)}
      <Dot x={d[0]} y={d[1]} r={4.2} ping />
      {[0, 1, 2].map((i) => (
        <Extrude key={i} poly={ngon(-24, 42, 11, 18)} h={3.2} z={Z + i * 3.4} pal={palettes.teal} uid={uid} />
      ))}
      <Chip x={20} y={36} w={92} h={36} uid={uid}>
        <path d="M19 9 L28 12.5 V19 C28 24.5 24 28 19 30 C14 28 10 24.5 10 19 V12.5 Z" fill="#1f7fbf" />
        <path d="M14.8 19.4 l3 3 l5.4 -6" stroke="#fff" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Lines x={38} y={10} w={46} />
      </Chip>
      <Chip x={214} y={108} w={86} h={36} uid={uid} delay={1.4}>
        {[10, 18, 26, 34, 42].map((x, i) => (
          <rect key={x} x={x + 4} y={27 - [8, 12, 9, 16, 20][i]} width="5" height={[8, 12, 9, 16, 20][i]} rx="1.6" fill={i === 4 ? "#2bc4b4" : "#8cc7ea"} />
        ))}
        <rect x="62" y="12" width="16" height="4" rx="2" fill="#0b2a4a" opacity="0.8" />
        <rect x="62" y="20" width="11" height="3.5" rx="1.75" fill="#a6bfd1" />
      </Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------------ Retail */
function Retail({ uid }: { uid: string }) {
  const [hx0, hy0] = proj(-12, 0, Z + 54);
  const [hx1, hy1] = proj(12, 0, Z + 54);
  const lift = 40;
  return (
    <Stage uid={uid}>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 6} rx="70" ry="26" fill={`url(#${uid}-shadow)`} />
      <g className="ia-bob">
        <Extrude poly={box(-6, -4, 46, 34)} h={52} z={Z} pal={palettes.navy} uid={uid} />
        <Extrude poly={box(-6, -4, 46, 34)} h={4} z={Z + 52} pal={palettes.sky} uid={uid} />
        <path
          d={`M${hx0 - 6} ${hy0 + 3} C${hx0 - 6} ${hy0 - lift} ${hx1 - 6} ${hy1 - lift} ${hx1 - 6} ${hy1 + 3}`}
          transform="translate(6 -1)" fill="none" stroke="#2bc4b4" strokeWidth="4" strokeLinecap="round"
        />
        <Wall wall="v" at={[-29, 13, Z]}>
          <circle cx="23" cy="24" r="10" fill="none" stroke="#2bc4b4" strokeWidth="2.4" />
          <circle cx="23" cy="24" r="3.6" fill="#2bc4b4" />
          <rect x="6" y="6" width="34" height="3" rx="1.5" fill="#fff" opacity="0.35" />
        </Wall>
      </g>
      <Extrude poly={box(34, 24, 26, 24)} h={16} z={Z} pal={palettes.sky} uid={uid} />
      <Wall wall="v" at={[21, 36, Z]}>
        <rect x="11" y="0" width="4" height="16" fill="#2bc4b4" opacity="0.9" />
      </Wall>
      <Extrude poly={box(-46, 28, 20, 18)} h={11} z={Z} pal={palettes.teal} uid={uid} />
      <Chip x={22} y={30} w={94} h={36} uid={uid}>
        <path d="M10 17 L19 8 H29 V18 L20 27 Z" fill="#1f7fbf" />
        <circle cx="25" cy="13" r="2" fill="#fff" />
        <Lines x={38} y={10} w={46} />
      </Chip>
      <Chip x={216} y={102} w={84} h={36} uid={uid} delay={1.5}>
        <path d="M10 12 H14 L17.5 24 H30 L33 15 H15.5" fill="none" stroke="#0b2a4a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="19" cy="28.5" r="1.9" fill="#0b2a4a" />
        <circle cx="28.5" cy="28.5" r="1.9" fill="#0b2a4a" />
        <Check x={62} y={18} r={8} />
      </Chip>
      <Dot x={262} y={44} r={3.2} ping />
    </Stage>
  );
}

/* ------------------------------------------------------------------ Manufacturing */
function gearPath(cx: number, cy: number, teeth: number, outer: number, inner: number) {
  const step = (Math.PI * 2) / teeth;
  const points: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const q = (k: number, r: number) => `${(cx + Math.cos(a + step * k) * r).toFixed(2)} ${(cy + Math.sin(a + step * k) * r).toFixed(2)}`;
    points.push(`${i === 0 ? "M" : "L"}${q(0.0, inner)} L${q(0.16, outer)} L${q(0.42, outer)} L${q(0.58, inner)}`);
  }
  return `${points.join(" ")} Z`;
}

function Gear({ cx, cy, teeth, outer, inner, uid, tone, reverse, duration }: {
  cx: number; cy: number; teeth: number; outer: number; inner: number; uid: string; tone: "blue" | "teal"; reverse?: boolean; duration: number;
}) {
  const d = gearPath(cx, cy, teeth, outer, inner);
  const style = { animationDuration: `${duration}s` };
  const spin = `ia-spin${reverse ? " ia-spin-rev" : ""}`;
  const holes = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return [cx + Math.cos(a) * inner * 0.58, cy + Math.sin(a) * inner * 0.58] as const;
  });
  return (
    <g>
      <g transform="translate(5 6)">
        <path d={d} fill={tone === "blue" ? "#0b2a4a" : "#0d5e58"} className={spin} style={style} />
      </g>
      <g className={spin} style={style}>
        <path d={d} fill={`url(#${uid}-gear-${tone})`} stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" strokeLinejoin="round" />
        <circle cx={cx} cy={cy} r={inner * 0.84} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        {holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={inner * 0.13} fill="#fff" opacity="0.8" />)}
        <circle cx={cx} cy={cy} r={inner * 0.3} fill={tone === "blue" ? "#2bc4b4" : "#fff"} stroke="rgba(11,42,74,0.25)" strokeWidth="1" />
      </g>
    </g>
  );
}

function Manufacturing({ uid }: { uid: string }) {
  return (
    <Stage uid={uid}>
      <defs>
        <radialGradient id={`${uid}-gear-blue`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#6fc0ee" />
          <stop offset="0.55" stopColor="#1f7fbf" />
          <stop offset="1" stopColor="#0f3f66" />
        </radialGradient>
        <radialGradient id={`${uid}-gear-teal`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#b6f5ec" />
          <stop offset="0.55" stopColor="#2bc4b4" />
          <stop offset="1" stopColor="#106f67" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 8} rx="88" ry="28" fill={`url(#${uid}-shadow)`} />
      <Extrude poly={box(0, 0, 100, 40)} h={9} z={Z} pal={palettes.navy} uid={uid} />
      <Gear cx={146} cy={74} teeth={14} outer={47} inner={39} uid={uid} tone="blue" duration={26} />
      <Gear cx={212} cy={98} teeth={8} outer={27} inner={21} uid={uid} tone="teal" reverse duration={14.9} />
      <Chip x={18} y={30} w={86} h={38} uid={uid}>
        <path d="M13 28 A15 15 0 0 1 43 28" fill="none" stroke="#dcebf5" strokeWidth="5" strokeLinecap="round" />
        <path d="M13 28 A15 15 0 0 1 36 15.4" fill="none" stroke="#2bc4b4" strokeWidth="5" strokeLinecap="round" />
        <rect x="52" y="11" width="22" height="4.5" rx="2.25" fill="#0b2a4a" opacity="0.82" />
        <rect x="52" y="20" width="14" height="3.5" rx="1.75" fill="#a6bfd1" />
      </Chip>
      <Chip x={222} y={30} w={80} h={36} uid={uid} delay={1.5}>
        <path d="M22 26 C22 26 20 24 20 20 V16 C20 12 23 9.5 26 9.5 C29 9.5 32 12 32 16 V20 C32 24 30 26 30 26 Z" fill="#1f7fbf" />
        <circle cx="26" cy="29" r="2.2" fill="#1f7fbf" />
        <Dot x={33} y={11} r={3.6} fill="#2bc4b4" ping />
        <Lines x={42} y={10} w={30} />
      </Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------------ Education */
function Education({ uid }: { uid: string }) {
  const cap = Z + 32;
  const [bx, by] = proj(0, 0, cap + 4);
  const [rx, ry] = proj(36, -36, cap + 4);
  return (
    <Stage uid={uid}>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 6} rx="74" ry="26" fill={`url(#${uid}-shadow)`} />
      <Extrude poly={box(40, 34, 30, 22)} h={7} z={Z} pal={palettes.teal} uid={uid} />
      <Extrude poly={box(40, 34, 28, 20)} h={6} z={Z + 7} pal={palettes.white} uid={uid} />
      <g className="ia-bob">
        <Extrude poly={ngon(0, 0, 25, 12, Math.PI / 12)} h={30} z={Z + 4} pal={palettes.blue} uid={uid} />
        <Extrude poly={box(0, 0, 72, 72)} h={5} z={cap + 4} pal={palettes.navy} uid={uid} />
        <circle cx={bx} cy={by + 3} r="3.4" fill="#2bc4b4" />
        <path d={`M${bx} ${by + 3} L${rx - 3} ${ry + 3}`} stroke="#2bc4b4" strokeWidth="1.6" strokeLinecap="round" />
        <g className="ia-swing" style={{ transformOrigin: `${rx - 3}px ${ry + 3}px`, transformBox: "view-box" }}>
          <path d={`M${rx - 3} ${ry + 3} V${ry + 28}`} stroke="#2bc4b4" strokeWidth="2.2" strokeLinecap="round" />
          <rect x={rx - 6.2} y={ry + 26} width="6.4" height="12" rx="2.4" fill="#2bc4b4" />
        </g>
      </g>
      <Chip x={18} y={44} w={92} h={36} uid={uid} delay={0.8}>
        <circle cx="20" cy="18" r="9" fill="#eaf5fc" stroke="#1f7fbf" strokeWidth="1.5" />
        <circle cx="20" cy="15.5" r="3" fill="#1f7fbf" />
        <path d="M13.6 24.4 C15 20.6 25 20.6 26.4 24.4" fill="#1f7fbf" />
        <rect x="38" y="12" width="44" height="5" rx="2.5" fill="#dcebf5" />
        <rect x="38" y="12" width="29" height="5" rx="2.5" fill="#2bc4b4" />
        <rect x="38" y="22" width="26" height="3.5" rx="1.75" fill="#a6bfd1" />
      </Chip>
      <Chip x={218} y={30} w={84} h={38} uid={uid} delay={1.7}>
        <path d="M10 8 H44 a6 6 0 0 1 6 6 V21 a6 6 0 0 1 -6 6 H27 L19 33 V27 H10 a0 0 0 0 1 0 0 Z" fill="#1f7fbf" />
        <rect x="17" y="13" width="26" height="3.2" rx="1.6" fill="#fff" opacity="0.9" />
        <rect x="17" y="19.5" width="17" height="3.2" rx="1.6" fill="#fff" opacity="0.65" />
        <Check x={66} y={19} r={8} />
      </Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------------ Real estate */
function RealEstate({ uid }: { uid: string }) {
  const wall = Z;
  const top = Z + 34;
  const ridge = top + 24;
  const slope: [number, number][] = [proj(-37, 0, ridge), proj(37, 0, ridge), proj(37, 31, top - 4), proj(-37, 31, top - 4)];
  const gable: [number, number][] = [proj(32, -24, top), proj(32, 24, top), proj(32, 0, top + 19)];
  const back: [number, number][] = [proj(-37, 0, ridge), proj(37, 0, ridge), proj(37, -31, top - 4), proj(-37, -31, top - 4)];
  const [px, py] = proj(0, 0, ridge + 20);
  return (
    <Stage uid={uid}>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 8} rx="84" ry="28" fill={`url(#${uid}-shadow)`} />
      <Extrude poly={box(0, 0, 64, 48)} h={34} z={wall} pal={palettes.white} uid={uid} />
      <polygon points={toPoints(back)} fill="#1a5f94" />
      <polygon points={toPoints(gable)} fill="#cfe3f1" stroke="#cfe3f1" strokeWidth="0.6" />
      <polygon points={toPoints(slope)} fill="#2f8dc9" stroke="#2f8dc9" strokeWidth="0.6" strokeLinejoin="round" />
      <polygon points={toPoints([proj(-37, 31, top - 4), proj(37, 31, top - 4), proj(37, 31, top - 8), proj(-37, 31, top - 8)])} fill="#16588a" />
      <Wall wall="v" at={[-32, 24, wall]}>
        <rect x="9" y="0" width="14" height="23" rx="2" fill="#2bc4b4" />
        <circle cx="20" cy="12" r="1.2" fill="#fff" />
        <rect x="35" y="11" width="20" height="14" rx="1.6" fill="#bfe3f6" stroke="#fff" strokeWidth="1.4" />
        <path d="M45 11 V25 M35 18 H55" stroke="#fff" strokeWidth="1.2" />
      </Wall>
      <Wall wall="u" at={[32, -24, wall]}>
        <rect x="12" y="10" width="24" height="15" rx="1.6" fill="#bfe3f6" stroke="#fff" strokeWidth="1.4" />
        <path d="M24 10 V25 M12 17.5 H36" stroke="#fff" strokeWidth="1.2" />
      </Wall>
      <Extrude poly={box(-48, 30, 5, 5)} h={9} z={Z} pal={palettes.navy} uid={uid} />
      <circle cx={proj(-48, 30, Z + 18)[0]} cy={proj(-48, 30, Z + 18)[1]} r="13" fill={`url(#${uid}-orb-teal)`} />
      <g className="ia-float" style={{ animationDelay: "0.4s" }}>
        <Pin x={px} y={py} s={1.25} />
      </g>
      <ellipse cx={px} cy={proj(0, 0, ridge + 6)[1] + 3} rx="12" ry="5" fill="#2bc4b4" opacity="0.35" className="ia-ping" />
      <Chip x={22} y={34} w={92} h={36} uid={uid}>
        <rect x="10" y="9" width="20" height="18" rx="3.5" fill="#eaf5fc" stroke="#1f7fbf" strokeWidth="1.4" />
        <rect x="10" y="9" width="20" height="6" rx="3" fill="#1f7fbf" />
        <path d="M15 21 l3 3 l6 -6" stroke="#2bc4b4" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Lines x={40} y={10} w={44} />
      </Chip>
      <Chip x={220} y={112} w={80} h={36} uid={uid} delay={1.5}>
        <path d="M10 8 H34 a5 5 0 0 1 5 5 V20 a5 5 0 0 1 -5 5 H22 L15 31 V25 H10 Z" fill="#2bc4b4" />
        <rect x="15" y="13" width="19" height="3" rx="1.5" fill="#fff" />
        <rect x="15" y="19" width="12" height="3" rx="1.5" fill="#fff" opacity="0.7" />
        <Lines x={46} y={11} w={24} />
      </Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------------ Logistics */
function Logistics({ uid }: { uid: string }) {
  const V = 2;
  const body = Z + 8;
  const wheel = (x: number) => (
    <g key={x}>
      <circle cx={x} cy="7" r="7.6" fill="#0b2a4a" />
      <circle cx={x} cy="7" r="3.2" fill="#9db8cc" />
    </g>
  );
  return (
    <Stage uid={uid}>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 8} rx="90" ry="28" fill={`url(#${uid}-shadow)`} />
      <Extrude poly={rect(-58, V - 20, 58, V + 20)} h={1.6} z={Z} pal={palettes.navy} uid={uid} />
      <path d={`M${proj(-54, V + 20, Z + 2.4)[0]} ${proj(-54, V + 20, Z + 2.4)[1]} L${proj(54, V + 20, Z + 2.4)[0]} ${proj(54, V + 20, Z + 2.4)[1]}`} stroke="#fff" strokeWidth="1.6" strokeOpacity="0.8" className="ia-dash" />
      <g className="ia-drive">
        <Extrude poly={box(-16, V, 58, 36)} h={40} z={body} pal={palettes.white} uid={uid} />
        <Extrude poly={box(28, V, 28, 36)} h={27} z={body} pal={palettes.teal} uid={uid} />
        <Wall wall="v" at={[-45, V + 18, body]}>
          <rect x="0" y="12" width="58" height="5" fill="#1f7fbf" />
          <rect x="0" y="12" width="58" height="1.2" fill="#fff" opacity="0.5" />
          <circle cx="17" cy="28" r="5.6" fill="none" stroke="#2bc4b4" strokeWidth="1.8" />
          <circle cx="17" cy="28" r="1.9" fill="#2bc4b4" />
          <rect x="30" y="26" width="20" height="3" rx="1.5" fill="#1f7fbf" opacity="0.35" />
        </Wall>
        <Wall wall="u" at={[42, V - 18, body]}>
          <rect x="7" y="13" width="22" height="10" rx="1.6" fill="#d8f3fb" stroke="#fff" strokeWidth="1.2" />
        </Wall>
        <Wall wall="v" at={[-45, V + 18, Z + 1]}>
          {[11, 36, 66, 80].map(wheel)}
        </Wall>
      </g>
      <g className="ia-float" style={{ animationDelay: "0.6s" }}>
        <Pin x={262} y={50} s={1.25} fill="#1f7fbf" />
      </g>
      <Chip x={18} y={30} w={96} h={36} uid={uid}>
        <circle cx="19" cy="18" r="8" fill="#eaf5fc" stroke="#1f7fbf" strokeWidth="1.4" />
        <path d="M19 12 V18 L23 20.5" stroke="#1f7fbf" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <rect x="35" y="11" width="46" height="5" rx="2.5" fill="#dcebf5" />
        <rect x="35" y="11" width="32" height="5" rx="2.5" fill="#2bc4b4" />
        <rect x="35" y="21" width="24" height="3.5" rx="1.75" fill="#a6bfd1" />
      </Chip>
      <Chip x={220} y={138} w={86} h={36} uid={uid} delay={1.5}>
        <Dot x={16} y={18} r={4} />
        <path d="M20 18 H33" stroke="#2bc4b4" strokeWidth="2" className="ia-dash" />
        <Dot x={37} y={18} r={4} fill="#1f7fbf" />
        <path d="M41 18 H54" stroke="#a6bfd1" strokeWidth="2" strokeDasharray="3 3" />
        <Dot x={58} y={18} r={4} fill="#a6bfd1" />
        <Dot x={37} y={18} r={4} fill="#1f7fbf" ping />
      </Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------------ Travel */
function Travel({ uid }: { uid: string }) {
  const orbit = "M 78 104 A 82 26 0 1 1 242 104 A 82 26 0 1 1 78 104 Z";
  return (
    <Stage uid={uid}>
      <defs>
        <clipPath id={`${uid}-globe`}>
          <circle cx="160" cy="88" r="40" />
        </clipPath>
      </defs>
      <ellipse cx="160" cy={proj(0, 0, Z)[1] + 8} rx="70" ry="24" fill={`url(#${uid}-shadow)`} />
      <Extrude poly={ngon(0, 0, 25, 24)} h={5} z={Z} pal={palettes.navy} uid={uid} />
      <Extrude poly={ngon(0, 0, 15, 24)} h={10} z={Z + 5} pal={palettes.sky} uid={uid} />
      <ellipse cx="160" cy="136" rx="30" ry="11" fill={`url(#${uid}-glow)`} />
      <circle cx="160" cy="88" r="40" fill={`url(#${uid}-orb)`} />
      <g clipPath={`url(#${uid}-globe)`} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1">
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx="160" cy="88" rx="40" ry="40" className="ia-meridian" style={{ animationDelay: `${-i * 2.2}s` }} />
        ))}
        {[-24, -8, 8, 24].map((dy) => {
          const half = Math.sqrt(40 * 40 - dy * dy);
          return <path key={dy} d={`M${160 - half} ${88 + dy} Q160 ${88 + dy + 7} ${160 + half} ${88 + dy}`} />;
        })}
        <path d="M120 88 H200" />
        <ellipse cx="146" cy="70" rx="22" ry="10" fill="#fff" opacity="0.1" stroke="none" transform="rotate(-24 146 70)" />
      </g>
      <Dot x={174} y={78} r={3.2} ping />
      <Dot x={146} y={100} r={2.6} fill="#fff" />
      <path d={orbit} fill="none" stroke="#1f7fbf" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="3 5" transform="rotate(-16 160 104)" />
      <g transform="rotate(-16 160 104)">
        <g className="ia-orbit" style={{ offsetPath: `path("${orbit}")` }}>
          <g transform="scale(1.7)">
            <path d="M9 0 L-7 -7.5 L-3.4 0 L-7 7.5 Z" fill="#0b2a4a" />
            <path d="M9 0 L-3.4 0 L-7 7.5 Z" fill="#1f7fbf" />
          </g>
        </g>
      </g>
      <Chip x={20} y={118} w={92} h={36} uid={uid} delay={0.6}>
        <Pin x={20} y={19} s={0.95} />
        <Lines x={37} y={10} w={44} />
      </Chip>
      <Chip x={226} y={140} w={86} h={38} uid={uid} delay={1.6}>
        <path d="M10 8 H34 a5 5 0 0 1 5 5 V19 a5 5 0 0 1 -5 5 H22 L15 30 V24 H10 Z" fill="#1f7fbf" />
        <rect x="15" y="12.5" width="18" height="3" rx="1.5" fill="#fff" />
        <rect x="15" y="18" width="11" height="3" rx="1.5" fill="#fff" opacity="0.7" />
        <path d="M44 14 H66 a5 5 0 0 1 5 5 V25 a5 5 0 0 1 -5 5 H62 L57 34 V30 H44 Z" fill="#2bc4b4" transform="translate(4 -3) scale(0.9)" />
        <rect x="56" y="17.5" width="14" height="2.8" rx="1.4" fill="#fff" />
      </Chip>
    </Stage>
  );
}

const scenes: Record<ShapeKey, (props: { uid: string }) => ReactNode> = {
  healthcare: Healthcare,
  finance: Finance,
  retail: Retail,
  manufacturing: Manufacturing,
  education: Education,
  realEstate: RealEstate,
  logistics: Logistics,
  travel: Travel,
};

export function IndustryArt({ shape }: { shape: ShapeKey }) {
  const Scene = scenes[shape] ?? Retail;
  return <Scene uid={`ia-${shape}`} />;
}

