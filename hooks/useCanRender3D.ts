"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotionPreference } from "./useReducedMotion";

let cached: boolean | undefined;

function deviceSupports3D() {
  if (cached !== undefined) return cached;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory < 2) || nav.hardwareConcurrency <= 2) {
    return (cached = false);
  }
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return (cached = Boolean(gl));
  } catch {
    return (cached = false);
  }
}

/** False on the server, with reduced motion, without WebGL or on constrained devices. */
export function useCanRender3D() {
  const reduced = useReducedMotionPreference();
  const supported = useSyncExternalStore(() => () => {}, deviceSupports3D, () => false);
  return supported && !reduced;
}
