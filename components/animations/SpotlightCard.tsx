"use client";

import { cn } from "@/lib/utils/cn";

export function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn("spotlight surface", className)}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      {children}
    </div>
  );
}
