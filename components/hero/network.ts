/**
 * Pure data for the hero network: clusters of nodes orbiting the Genzbrook mark.
 * Positions are in unit space (the outer edge of the network is 1) so the canvas can scale them freely.
 */
export interface NetNode {
  /** Home position, unit space. */
  hx: number;
  hy: number;
  /** Radius in px at a 600px-wide hero. */
  r: number;
  teal: boolean;
  hub: boolean;
  cluster: number;
  phase: number;
  speed: number;
  amp: number;
  /** Seconds before the node fades in. */
  delay: number;
  /** Pointer repel offset, eased every frame. */
  ox: number;
  oy: number;
}

/** A route data packets can follow. `a === -1` is the logo at the centre. */
export interface Link {
  a: number;
  b: number;
  kind: "local" | "ring" | "core";
}

export interface Network {
  nodes: NetNode[];
  local: [number, number][];
  hubs: number[];
  links: Link[];
}

export const TAU = Math.PI * 2;

/** Small deterministic PRNG: the network is composed the same way on every visit. */
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildNetwork(compact: boolean): Network {
  const rand = mulberry32(compact ? 11 : 29);
  const clusters = compact ? 9 : 13;
  const nodes: NetNode[] = [];
  const local: [number, number][] = [];
  const hubs: number[] = [];
  const seen = new Set<string>();

  const connect = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (a === b || seen.has(key)) return;
    seen.add(key);
    local.push([a, b]);
  };

  for (let c = 0; c < clusters; c++) {
    const angle = (c / clusters) * TAU + (rand() - 0.5) * 0.42;
    const ring = 0.66 + rand() * 0.27;
    const cx = Math.cos(angle) * ring;
    const cy = Math.sin(angle) * ring;
    const count = 4 + Math.floor(rand() * 3);
    const start = nodes.length;

    for (let k = 0; k < count; k++) {
      const hub = k === 0;
      const a = rand() * TAU;
      const d = hub ? 0 : 0.05 + rand() * 0.115;
      nodes.push({
        hx: cx + Math.cos(a) * d,
        hy: cy + Math.sin(a) * d,
        r: hub ? 3.7 + rand() * 1.1 : 1.7 + rand() * 1.7,
        teal: hub ? c % 2 === 0 : rand() < 0.24,
        hub,
        cluster: c,
        phase: rand() * TAU,
        speed: 0.45 + rand() * 0.55,
        amp: 0.006 + rand() * 0.011,
        delay: 0.15 + c * 0.06 + rand() * 0.8,
        ox: 0,
        oy: 0,
      });
    }
    hubs.push(start);

    // Each node reaches for its two nearest neighbours, so every cluster reads as one small network.
    for (let i = start; i < nodes.length; i++) {
      nodes
        .slice(start, nodes.length)
        .map((n, j) => ({ j: start + j, d: Math.hypot(n.hx - nodes[i].hx, n.hy - nodes[i].hy) }))
        .filter(({ j }) => j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach(({ j }) => connect(i, j));
    }
  }

  const links: Link[] = local.map(([a, b]) => ({ a, b, kind: "local" }));
  hubs.forEach((h, i) => {
    links.push({ a: h, b: hubs[(i + 1) % hubs.length], kind: "ring" });
    links.push({ a: -1, b: h, kind: "core" });
  });

  return { nodes, local, hubs, links };
}
