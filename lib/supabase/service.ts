import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "./env";

const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";

/**
 * Bypasses Row Level Security. Only for trusted server code that has already validated input
 * (form submissions). Returns null when not configured.
 */
export function createServiceClient() {
  if (!supabaseUrl || !secretKey) return null;
  return createClient(supabaseUrl, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
