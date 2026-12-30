import "server-only";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createSessionClient } from "@/lib/supabase/server";

/** Call at the top of every admin page and server action. */
export async function requireAdmin() {
  if (!isSupabaseConfigured) redirect("/admin/login");

  const db = await createSessionClient();
  // getUser() verifies the token with the auth server; a forged cookie is not enough.
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await db.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") redirect("/admin/login?error=forbidden");

  return { db, user };
}
