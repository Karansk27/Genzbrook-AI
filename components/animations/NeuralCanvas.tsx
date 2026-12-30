"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/**
 * Lightweight 2D node network for section backgrounds. Nodes drift, link up and lean toward the
 * pointer. Renders a single still frame with reduced motion and pauses when off screen.
 */
export function NeuralCanvas({ className, density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let visible = false;
    const pointer = { x: -999, y: -999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.round(((width * height) / 19000) * density));
      // Deterministic placement keeps the still frame composed.
      nodes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 0.618034) % 1) * width,
        y: ((i * 0.754877) % 1) * height,
        vx: Math.cos(i * 2.4) * 0.18,
        vy: Math.sin(i * 2.4) * 0.18,
        r: i % 9 === 0 ? 3.4 : 1.8,
      }));
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 130) continue;
          ctx.strokeStyle = `rgba(31,127,191,${(1 - d / 130) * 0.24})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        const near = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (near < 160) {
          ctx.strokeStyle = `rgba(43,196,180,${(1 - near / 160) * 0.7})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        ctx.fillStyle = a.r > 3 ? "rgba(43,196,180,0.75)" : "rgba(31,127,191,0.45)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      draw();
      if (visible) frame = requestAnimationFrame(step);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !reduced;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(step);
    });
    observer.observe(canvas);
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced, density]);

  return <canvas ref={ref} aria-hidden="true" className={className ?? "pointer-events-none absolute inset-0 h-full w-full"} />;
}
