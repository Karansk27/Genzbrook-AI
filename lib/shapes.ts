import type { ShapeKey } from "@/types/content";

/** Node-and-edge "constellations": one per industry, shared by the 3D scene and the SVG artwork. */
export type Vec3 = [number, number, number];
export interface Shape {
  nodes: Vec3[];
  edges: [number, number][];
}

type P2 = [number, number];

function builder() {
  const nodes: Vec3[] = [];
  const edges: [number, number][] = [];

  const line = (points: Vec3[], closed = false) => {
    const start = nodes.length;
    nodes.push(...points);
    for (let i = 0; i < points.length - 1; i++) edges.push([start + i, start + i + 1]);
    if (closed) edges.push([start + points.length - 1, start]);
    return start;
  };

  /** Extrudes a 2D outline into front and back faces joined by struts. */
  const prism = (outline: P2[], depth: number) => {
    const front = line(outline.map(([x, y]): Vec3 => [x, y, depth]), true);
    const back = line(outline.map(([x, y]): Vec3 => [x, y, -depth]), true);
    outline.forEach((_, i) => edges.push([front + i, back + i]));
  };

  const ring = (cx: number, cy: number, z: number, r: number, count: number) =>
    line(
      Array.from({ length: count }, (_, i): Vec3 => {
        const a = (i / count) * Math.PI * 2;
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z];
      }),
      true,
    );

  return { nodes, edges, line, prism, ring };
}

const factories: Record<ShapeKey, () => Shape> = {
  healthcare() {
    const b = builder();
    b.prism(
      [[-0.35, 1], [0.35, 1], [0.35, 0.35], [1, 0.35], [1, -0.35], [0.35, -0.35], [0.35, -1], [-0.35, -1], [-0.35, -0.35], [-1, -0.35], [-1, 0.35], [-0.35, 0.35]],
      0.25,
    );
    b.line([[-0.85, 0, 0.5], [-0.38, 0, 0.5], [-0.2, 0.38, 0.5], [0.02, -0.42, 0.5], [0.2, 0.16, 0.5], [0.38, 0, 0.5], [0.85, 0, 0.5]]);
    return b;
  },
  finance() {
    const b = builder();
    [0.5, 0.85, 1.2, 1.7].forEach((h, i) => {
      const x = -1.1 + i * 0.6;
      b.prism([[x, -0.95], [x + 0.4, -0.95], [x + 0.4, -0.95 + h], [x, -0.95 + h]], 0.22);
    });
    b.line([[-0.9, -0.15, 0.45], [-0.3, 0.2, 0.45], [0.3, 0.5, 0.45], [0.9, 1.1, 0.45]]);
    return b;
  },
  retail() {
    const b = builder();
    b.prism([[-0.75, 0.4], [0, 0.4], [0.75, 0.4], [0.85, -0.3], [0.95, -1], [0, -1], [-0.95, -1], [-0.85, -0.3]], 0.34);
    for (const z of [0.34, -0.34]) {
      b.line(
        Array.from({ length: 9 }, (_, i): Vec3 => {
          const a = (i / 8) * Math.PI;
          return [Math.cos(a) * 0.42, 0.4 + Math.sin(a) * 0.62, z];
        }),
      );
    }
    return b;
  },
  manufacturing() {
    const b = builder();
    const outline: P2[] = Array.from({ length: 32 }, (_, i) => {
      const a = ((i - 0.5) / 32) * Math.PI * 2;
      const r = i % 4 < 2 ? 1.1 : 0.82;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    b.prism(outline, 0.2);
    b.ring(0, 0, 0.3, 0.36, 10);
    b.ring(0, 0, -0.3, 0.36, 10);
    return b;
  },
  education() {
    const b = builder();
    const top = b.line([[-1.25, 0.35, 0], [0, 0.02, 0.75], [1.25, 0.35, 0], [0, 0.72, -0.75]], true);
    const centre = b.line([[0, 0.38, 0]]);
    for (let i = 0; i < 4; i++) b.edges.push([top + i, centre]);
    const upper = b.line(
      Array.from({ length: 10 }, (_, i): Vec3 => {
        const a = (i / 10) * Math.PI * 2;
        return [Math.cos(a) * 0.62, 0.05, Math.sin(a) * 0.38];
      }),
      true,
    );
    const lower = b.line(
      Array.from({ length: 10 }, (_, i): Vec3 => {
        const a = (i / 10) * Math.PI * 2;
        return [Math.cos(a) * 0.62, -0.55, Math.sin(a) * 0.38];
      }),
      true,
    );
    for (let i = 0; i < 10; i += 2) b.edges.push([upper + i, lower + i]);
    const tassel = b.line([[0.75, 0.3, 0.25], [1.0, 0.05, 0.3], [1.0, -0.5, 0.3], [0.88, -0.72, 0.3], [1.12, -0.72, 0.3]]);
    b.edges.push([centre, tassel], [tassel + 2, tassel + 4]);
    return b;
  },
  realEstate() {
    const b = builder();
    b.prism([[-0.95, -0.95], [0.95, -0.95], [0.95, 0.15], [0, 1.05], [-0.95, 0.15]], 0.5);
    b.line([[-0.24, -0.95, 0.52], [-0.24, -0.3, 0.52], [0.24, -0.3, 0.52], [0.24, -0.95, 0.52]]);
    b.ring(0, 0.38, 0.52, 0.18, 8);
    return b;
  },
  logistics() {
    const b = builder();
    b.prism([[-1.25, -0.35], [0.2, -0.35], [0.2, 0.75], [-1.25, 0.75]], 0.36);
    b.prism([[0.36, -0.35], [1.25, -0.35], [1.25, 0.08], [0.95, 0.48], [0.36, 0.48]], 0.36);
    for (const z of [0.42, -0.42]) {
      b.ring(-0.8, -0.55, z, 0.24, 8);
      b.ring(0.82, -0.55, z, 0.24, 8);
    }
    return b;
  },
  travel() {
    const b = builder();
    const s = b.line([[1.05, 0.7, 0], [-1.05, 0.38, 0.62], [-0.4, 0.05, 0], [-0.55, -0.72, -0.35], [-0.18, -0.3, 0.12]]);
    b.edges.push([s, s + 2], [s, s + 3], [s, s + 4], [s + 2, s + 4]);
    b.line(
      Array.from({ length: 22 }, (_, i): Vec3 => {
        const a = (i / 22) * Math.PI * 2;
        return [Math.cos(a) * 1.35, Math.sin(a) * 0.38 - 0.1 + Math.cos(a) * 0.22, Math.sin(a) * 0.8];
      }),
      true,
    );
    return b;
  },
};

/** Splits long edges so every shape reads as a connected network. */
function densify({ nodes, edges }: Shape, maxLength = 0.55): Shape {
  const outNodes = [...nodes];
  const outEdges: [number, number][] = [];
  for (const [a, b] of edges) {
    const p = nodes[a];
    const q = nodes[b];
    const parts = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / maxLength));
    let previous = a;
    for (let i = 1; i < parts; i++) {
      const t = i / parts;
      outNodes.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]);
      outEdges.push([previous, outNodes.length - 1]);
      previous = outNodes.length - 1;
    }
    outEdges.push([previous, b]);
  }
  return { nodes: outNodes, edges: outEdges };
}

export function getShape(key: ShapeKey): Shape {
  return densify((factories[key] ?? factories.retail)());
}

/** Orthographic projection to SVG space with a slight 3/4 view. */
export function project([x, y, z]: Vec3, yaw = -0.5, pitch = 0.22) {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
  const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
  const depth = y * Math.sin(pitch) + z1 * Math.cos(pitch);
  return { x: x1, y: -y1, depth };
}
