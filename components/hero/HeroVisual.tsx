"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useOnScreen } from "@/hooks/useInView";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import mark from "@/public/brand/genzbrook-mark.png";
import { buildNetwork, TAU, type Network } from "./network";

const BLUE = "31,127,191";
const TEAL = "43,196,180";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

interface Packet {
  link: number;
  t: number;
  speed: number;
  dir: 1 | -1;
}

interface Scene {
  net: Network;
  packets: Packet[];
  sx: Float32Array;
  sy: Float32Array;
  pulse: number;
}

function createScene(compact: boolean): Scene {
  const net = buildNetwork(compact);
  const packetCount = compact ? 13 : 32;
  const packets: Packet[] = Array.from({ length: packetCount }, (_, i) => ({
    link: (i * 7) % net.links.length,
    t: (i * 0.37) % 1,
    speed: 0.28 + ((i * 13) % 10) / 22,
    dir: i % 3 === 0 ? -1 : 1,
  }));
  return { net, packets, sx: new Float32Array(net.nodes.length), sy: new Float32Array(net.nodes.length), pulse: 0 };
}

/**
 * Draws one frame. `t` is seconds since the hero appeared (drives drift and the intro),
 * `pointer` is -1..1 across the hero or null when no mouse is present.
 */
function draw(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  w: number,
  h: number,
  t: number,
  dt: number,
  pointer: { x: number; y: number } | null,
  parallax: { x: number; y: number },
) {
  const { net, packets, sx, sy } = scene;
  const { nodes } = net;
  const S = Math.min(w, h);
  const R = S * 0.47;
  const scale = Math.max(0.75, S / 600);
  const cx = w / 2 + parallax.x * S * 0.018;
  const cy = h / 2 + parallax.y * S * 0.018;
  const logoR = S * 0.185;
  const rot = t * 0.024;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);

  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = "round";

  // Node positions: orbiting home, gentle drift, and a soft push away from the pointer.
  const appear = new Float32Array(nodes.length);
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    appear[i] = ease((t - n.delay) / 0.85);
    const dx = Math.sin(t * n.speed + n.phase) * n.amp;
    const dy = Math.cos(t * n.speed * 0.83 + n.phase * 1.7) * n.amp;
    const ux = (n.hx + dx) * cos - (n.hy + dy) * sin;
    const uy = (n.hx + dx) * sin + (n.hy + dy) * cos;
    let tx = 0;
    let ty = 0;
    if (pointer) {
      const ddx = cx + ux * R - (w / 2 + pointer.x * (w / 2));
      const ddy = cy + uy * R - (h / 2 + pointer.y * (h / 2));
      const d = Math.hypot(ddx, ddy);
      const reach = S * 0.28;
      if (d < reach) {
        const push = ((1 - d / reach) ** 2 * S * 0.09) / (d || 1);
        tx = ddx * push;
        ty = ddy * push;
      }
    }
    n.ox += (tx - n.ox) * 0.09;
    n.oy += (ty - n.oy) * 0.09;
    const depth = (i % 3) - 1; // back, middle, front layer
    const fly = 1 + (1 - appear[i]) ** 2 * 0.9; // intro: nodes arrive from outside
    sx[i] = cx + ux * R * fly + n.ox + parallax.x * S * 0.012 * depth;
    sy[i] = cy + uy * R * fly + n.oy + parallax.y * S * 0.012 * depth;
  }

  // Signal rings leaving the logo.
  for (let k = 0; k < 2; k++) {
    const u = ((t + k * 2.1) % 4.2) / 4.2;
    const radius = logoR * 1.12 + u * (R * 0.98 - logoR * 1.12);
    const alpha = (1 - u) ** 2 * 0.2 * ease(t / 1.4);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TAU);
    ctx.strokeStyle = `rgba(${TEAL},${alpha})`;
    ctx.lineWidth = 1.4 * scale;
    ctx.stroke();
  }

  // Links that form and dissolve between neighbouring clusters as nodes drift.
  const reach = R * 0.3;
  ctx.lineWidth = 1 * scale;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].cluster === nodes[j].cluster) continue;
      const d = Math.hypot(sx[i] - sx[j], sy[i] - sy[j]);
      if (d > reach) continue;
      const alpha = (1 - d / reach) ** 1.3 * 0.5 * Math.min(appear[i], appear[j]);
      if (alpha < 0.02) continue;
      ctx.strokeStyle = `rgba(${BLUE},${alpha})`;
      ctx.beginPath();
      ctx.moveTo(sx[i], sy[i]);
      ctx.lineTo(sx[j], sy[j]);
      ctx.stroke();
    }
  }

  // The backbone: hub to hub around the ring, and every hub feeding the G.
  const intro = ease((t - 0.3) / 1.6);
  const ringPath = new Path2D();
  net.hubs.forEach((hub, i) => {
    const next = net.hubs[(i + 1) % net.hubs.length];
    ringPath.moveTo(sx[hub], sy[hub]);
    ringPath.lineTo(sx[next], sy[next]);
  });
  ctx.strokeStyle = `rgba(${BLUE},${0.2 * intro})`;
  ctx.lineWidth = 1.1 * scale;
  ctx.stroke(ringPath);

  for (const hub of net.hubs) {
    const dx = sx[hub] - cx;
    const dy = sy[hub] - cy;
    const d = Math.hypot(dx, dy) || 1;
    const x0 = cx + (dx / d) * logoR * 0.92;
    const y0 = cy + (dy / d) * logoR * 0.92;
    const g = ctx.createLinearGradient(x0, y0, sx[hub], sy[hub]);
    g.addColorStop(0, `rgba(${TEAL},0)`);
    g.addColorStop(1, `rgba(${BLUE},${0.26 * Math.min(intro, appear[hub])})`);
    ctx.strokeStyle = g;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(sx[hub], sy[hub]);
    ctx.stroke();
  }

  // Edges inside each cluster.
  ctx.lineWidth = 1.15 * scale;
  for (const [a, b] of net.local) {
    const alpha = 0.5 * Math.min(appear[a], appear[b]);
    if (alpha < 0.01) continue;
    ctx.strokeStyle = `rgba(${BLUE},${alpha})`;
    ctx.beginPath();
    ctx.moveTo(sx[a], sy[a]);
    ctx.lineTo(sx[b], sy[b]);
    ctx.stroke();
  }

  // Data packets travelling along the links.
  for (const p of packets) {
    p.t += dt * p.speed;
    if (p.t >= 1) {
      if (p.dir === -1 && net.links[p.link].a === -1) scene.pulse = 1; // packet reached the G
      p.t -= 1;
      p.link = (p.link * 5 + 3 + Math.floor(Math.random() * net.links.length)) % net.links.length;
      p.dir = Math.random() < 0.45 ? -1 : 1;
    }
    const link = net.links[p.link];
    let x1: number;
    let y1: number;
    if (link.a === -1) {
      const dx = sx[link.b] - cx;
      const dy = sy[link.b] - cy;
      const d = Math.hypot(dx, dy) || 1;
      x1 = cx + (dx / d) * logoR * 0.92;
      y1 = cy + (dy / d) * logoR * 0.92;
    } else {
      x1 = sx[link.a];
      y1 = sy[link.a];
    }
    const x2 = sx[link.b];
    const y2 = sy[link.b];
    const from = p.dir === 1 ? 0 : 1;
    const u = from + p.dir * p.t;
    const head = { x: x1 + (x2 - x1) * u, y: y1 + (y2 - y1) * u };
    const back = u - p.dir * 0.22;
    const tail = { x: x1 + (x2 - x1) * back, y: y1 + (y2 - y1) * back };
    const fade = Math.sin(p.t * Math.PI) * intro;

    const trail = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
    trail.addColorStop(0, `rgba(${TEAL},0)`);
    trail.addColorStop(1, `rgba(${TEAL},${0.85 * fade})`);
    ctx.strokeStyle = trail;
    ctx.lineWidth = 1.8 * scale;
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.lineTo(head.x, head.y);
    ctx.stroke();

    ctx.fillStyle = `rgba(${TEAL},${0.2 * fade})`;
    ctx.beginPath();
    ctx.arc(head.x, head.y, 9 * scale, 0, TAU);
    ctx.fill();
    ctx.fillStyle = `rgba(${TEAL},${fade})`;
    ctx.beginPath();
    ctx.arc(head.x, head.y, 2.3 * scale, 0, TAU);
    ctx.fill();
  }

  if (scene.pulse > 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, logoR * (1.05 + (1 - scene.pulse) * 0.4), 0, TAU);
    ctx.strokeStyle = `rgba(${TEAL},${scene.pulse * 0.55})`;
    ctx.lineWidth = 2.5 * scale;
    ctx.stroke();
    scene.pulse -= dt * 1.5;
  }

  // Nodes: teal ones breathe with a soft halo.
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    const a = appear[i];
    if (a <= 0.01) continue;
    const r = n.r * scale * (0.4 + 0.6 * a) * (1 + ((i % 3) - 1) * 0.22);
    const color = n.teal ? TEAL : BLUE;
    if (n.teal || n.hub) {
      const breathe = 0.5 + 0.5 * Math.sin(t * 1.6 + n.phase);
      ctx.fillStyle = `rgba(${color},${(0.08 + 0.1 * breathe) * a})`;
      ctx.beginPath();
      ctx.arc(sx[i], sy[i], r * (2.6 + breathe * 0.9), 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(${color},${0.16 * a})`;
      ctx.beginPath();
      ctx.arc(sx[i], sy[i], r * 1.8, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = `rgba(${color},${a})`;
    ctx.beginPath();
    ctx.arc(sx[i], sy[i], r, 0, TAU);
    ctx.fill();
  }
}

/**
 * The Genzbrook G at the centre of a living network: clusters of nodes orbit it, links form and fade
 * as they drift, and data packets run along the connections. Plain 2D canvas, so it is light on phones;
 * it pauses off screen and renders a single still frame for reduced-motion visitors.
 */
export function HeroVisual() {
  const reduced = useReducedMotionPreference();
  const [wrap, visible] = useOnScreen<HTMLDivElement>("0px");
  const canvas = useRef<HTMLCanvasElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const scene = useRef<Scene | null>(null);
  const size = useRef({ w: 0, h: 0 });
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const parallax = useRef({ x: 0, y: 0 });

  // Size the canvas to its box, sharp on high-density screens.
  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const compact = window.matchMedia("(max-width: 767px)").matches;
    scene.current = createScene(compact);

    const resize = () => {
      const rect = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
      size.current = { w: rect.width, h: rect.height };
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      cv.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced && scene.current) {
        const ctx = cv.getContext("2d");
        if (ctx) draw(ctx, scene.current, rect.width, rect.height, 4, 0, null, { x: 0, y: 0 });
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [wrap, reduced]);

  // Pointer parallax on desktop only.
  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !wrap.current) return;
      const rect = wrap.current.getBoundingClientRect();
      pointer.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
      };
    };
    const onLeave = () => (pointer.current = null);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, wrap]);

  // Intro on every page load; any input skips it.
  useEffect(() => {
    const skip = () => (clock.current = Math.max(clock.current, 4));
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, skip));
  }, []);

  // Animation loop, only while the hero is on screen.
  useEffect(() => {
    if (reduced || !visible) return;
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const intro = clock.current < 2.2;
      clock.current += intro ? dt * 1.8 : dt;
      const { w, h } = size.current;
      const s = scene.current;
      if (s && w > 0) {
        const p = pointer.current;
        parallax.current.x += ((p ? p.x : 0) - parallax.current.x) * 0.06;
        parallax.current.y += ((p ? p.y : 0) - parallax.current.y) * 0.06;
        draw(ctx, s, w, h, clock.current, dt, p, parallax.current);
        const shift = Math.min(w, h) * 0.012;
        if (logo.current) {
          logo.current.style.transform = `translate3d(${(-parallax.current.x * shift).toFixed(2)}px, ${(-parallax.current.y * shift).toFixed(2)}px, 0)`;
        }
        if (glow.current) {
          glow.current.style.opacity = String(0.8 + 0.2 * Math.sin(clock.current * 1.1));
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, visible]);

  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      role="img"
      aria-label="The Genzbrook G at the centre of a connected network of AI nodes"
    >
      <div ref={wrap} className="relative aspect-square h-full max-h-full max-w-full">
        <div
          ref={glow}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(31_127_191/0.2)_0%,rgb(43_196_180/0.1)_34%,transparent_68%)]"
        />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div ref={logo} className="absolute left-1/2 top-1/2 w-[35%] -translate-x-1/2 -translate-y-1/2 will-change-transform">
          <Image
            src={mark}
            alt=""
            priority
            className="drift h-auto w-full drop-shadow-[0_24px_30px_rgb(11_42_74/0.22)]"
            sizes="(max-width: 768px) 40vw, 240px"
          />
        </div>
      </div>
    </div>
  );
}
