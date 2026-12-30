"use client";

import { track } from "@/components/layout/Analytics";

export function ProductVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  return (
    <video controls playsInline preload="none" poster={poster} aria-label={`${title} demo video`} onPlay={() => track("demo_play", { product: title })} className="aspect-video w-full rounded-3xl border border-line bg-black shadow-xl">
      <source src={src} type="video/mp4" />
    </video>
  );
}
