import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createServiceClient } from "@/lib/supabase/service";

const memory = new Map<string, { count: number; reset: number }>();

/** Raw IP addresses are never stored, only a hash. */
export async function clientKey(scope: string) {
  const h = await headers();
  // On Vercel these headers are set by the platform and cannot be spoofed by the visitor.
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return `${scope}:${createHash("sha256").update(ip).digest("hex").slice(0, 32)}`;
}

function memoryLimit(key: string, max: number, windowSeconds: number) {
  const now = Date.now();
  if (memory.size > 5000) for (const [k, v] of memory) if (v.reset < now) memory.delete(k);
  const entry = memory.get(key);
  if (!entry || entry.reset < now) {
    memory.set(key, { count: 1, reset: now + windowSeconds * 1000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}

/** In-memory per server instance, plus a shared database counter when Supabase is configured. */
export async function allowRequest(key: string, max = 5, windowSeconds = 600) {
  if (!memoryLimit(key, max, windowSeconds)) return false;
  const db = createServiceClient();
  if (!db) return true;
  const { data, error } = await db.rpc("hit_rate_limit", { p_key: key, p_max: max, p_window_seconds: windowSeconds });
  if (error) {
    console.error("Rate limit check failed:", error.message);
    return true; // the in-memory limit above still applies
  }
  return data === true;
}
