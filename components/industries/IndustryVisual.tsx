"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Constellation } from "@/components/animations/Constellation";
import { useCanRender3D } from "@/hooks/useCanRender3D";
import { useOnScreen } from "@/hooks/useInView";
import type { ShapeKey } from "@/types/content";

const ConstellationScene = dynamic(() => import("@/components/three/ConstellationScene"), { ssr: false });

export function IndustryVisual({ shape, label }: { shape: ShapeKey; label: string }) {
  const canRender = useCanRender3D();
  const [ref, visible] = useOnScreen<HTMLDivElement>("0px");
  const [ready, setReady] = useState(false);

  return (
    <div ref={ref} className="relative h-full w-full" role="img" aria-label={label}>
      {(!canRender || !ready) && (
        <div className="absolute inset-0 p-4">
          <Constellation shape={shape} />
        </div>
      )}
      {canRender && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <ConstellationScene shape={shape} active={visible} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
