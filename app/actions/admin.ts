"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { parseEntryForm, statuses, type FormValues } from "@/lib/admin/form";
import { getInbox } from "@/lib/admin/inbox";
import { getResource } from "@/lib/admin/resources";
import { parseSettings } from "@/lib/admin/settings";
import type { AdminState } from "@/lib/admin/state";
import { detectImage } from "@/lib/admin/upload";
import { allowRequest, clientKey } from "@/lib/rate-limit";
import { isSupabaseConfigured, supabaseUrl } from "@/lib/supabase/env";
import { createSessionClient } from "@/lib/supabase/server";

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

/** Public pages are cached; refresh them as soon as content changes. */
function refreshSite() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}

export async function signIn(_previous: AdminState, formData: FormData): Promise<AdminState> {
  if (!isSupabaseConfigured) return { message: "Supabase is not configured yet." };
  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const fail = (message: string): AdminState => ({ message, values: { email } });
  if (!email || !password) return fail("Enter your email and password.");
  if (!(await allowRequest(await clientKey("admin-login"), 8, 900))) {
    return fail("Too many sign-in attempts. Try again in 15 minutes.");
  }

  const db = await createSessionClient();
  const { error } = await db.auth.signInWithPassword({ email, password });
  // Same message for a wrong email or password, so accounts cannot be discovered.
  if (error) return fail("Email or password is incorrect.");
  redirect("/admin");
}

export async function signOut() {
  const db = await createSessionClient();
  await db.auth.signOut();
  redirect("/admin/login");
}

export async function saveEntry(resourceKey: string, id: string | null, _previous: AdminState, formData: FormData): Promise<AdminState> {
  const { db } = await requireAdmin();
  const resource = getResource(resourceKey);
  if (!resource || (id !== null && !uuid.test(id))) return { message: "Unknown content type." };

  const values: FormValues = {};
  for (const key of new Set(formData.keys())) {
    if (key.startsWith("$") || key.endsWith("__file")) continue;
    const all = formData.getAll(key).map(String);
    values[key] = resource.fields.some((f) => f.name === key && f.type === "multi") ? all : (all[0] ?? "");
  }
  const fail = (message: string, errors?: Record<string, string>): AdminState => ({ message, errors, values });

  let existing: Record<string, unknown> = {};
  if (id) {
    const { data, error } = await db.from(resource.table).select("data").eq("id", id).maybeSingle();
    if (error || !data) return fail("This entry no longer exists.");
    existing = data.data ?? {};
  }

  // Check everything else first, so a rejected form does not leave an orphaned upload behind.
  const check = parseEntryForm(resource, values, existing, supabaseUrl);
  if (!check.ok) return fail("Please fix the highlighted fields.", check.errors);

  for (const field of resource.fields.filter((f) => f.type === "image")) {
    const file = formData.get(`${field.name}__file`);
    if (!(file instanceof File) || file.size === 0) continue;
    if (file.size > MAX_IMAGE_BYTES) return fail("Image is too large.", { [field.name]: "Use an image under 3 MB." });
    const bytes = new Uint8Array(await file.arrayBuffer());
    const kind = detectImage(bytes);
    if (!kind) return fail("Unsupported image.", { [field.name]: "Use a PNG, JPEG, WebP or AVIF image." });
    const path = `${resource.table}/${randomUUID()}.${kind.ext}`;
    const { error } = await db.storage.from("media").upload(path, bytes, { contentType: kind.type, cacheControl: "31536000" });
    if (error) return fail(`Upload failed: ${error.message}`);
    values[field.name] = db.storage.from("media").getPublicUrl(path).data.publicUrl;
  }

  const parsed = parseEntryForm(resource, values, existing, supabaseUrl);
  if (!parsed.ok) return fail("Please fix the highlighted fields.", parsed.errors);

  const { error } = id
    ? await db.from(resource.table).update(parsed.row).eq("id", id)
    : await db.from(resource.table).insert(parsed.row);
  if (error) {
    if (error.code === "23505") return fail("That slug is already used.", { slug: "Choose a different slug." });
    return fail(`Could not save: ${error.message}`);
  }

  refreshSite();
  redirect(`/admin/content/${resourceKey}?saved=1`);
}

export async function setEntryStatus(resourceKey: string, id: string, formData: FormData) {
  const { db } = await requireAdmin();
  const resource = getResource(resourceKey);
  const status = text(formData, "status");
  if (!resource || !uuid.test(id) || !(statuses as readonly string[]).includes(status)) return;
  const { error } = await db.from(resource.table).update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  refreshSite();
}

export async function deleteEntry(resourceKey: string, id: string) {
  const { db } = await requireAdmin();
  const resource = getResource(resourceKey);
  if (!resource || !uuid.test(id)) return;
  const { error } = await db.from(resource.table).delete().eq("id", id);
  if (error) throw new Error(error.message);
  refreshSite();
}

export async function setSubmissionStatus(type: string, id: string, formData: FormData) {
  const { db } = await requireAdmin();
  const inbox = getInbox(type);
  const status = text(formData, "status");
  if (!inbox || !uuid.test(id) || !(inbox.statuses as readonly string[]).includes(status)) return;
  const { error } = await db.from(inbox.table).update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function deleteSubmission(type: string, id: string) {
  const { db } = await requireAdmin();
  const inbox = getInbox(type);
  if (!inbox || !uuid.test(id)) return;
  const { error } = await db.from(inbox.table).delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function saveSettings(_previous: AdminState, formData: FormData): Promise<AdminState> {
  const { db } = await requireAdmin();
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) if (typeof value === "string" && !key.startsWith("$")) values[key] = value;

  const parsed = parseSettings(values);
  if (!parsed.ok) return { message: "Please fix the highlighted fields.", errors: parsed.errors, values };

  const { error } = await db.from("site_settings").upsert({ key: "site", value: parsed.value });
  if (error) return { message: `Could not save: ${error.message}`, values };
  refreshSite();
  return { ok: true, message: "Saved. The website now shows this content.", values };
}

export async function saveSeo(_previous: AdminState, formData: FormData): Promise<AdminState> {
  const { db } = await requireAdmin();
  const path = text(formData, "path");
  const title = text(formData, "title");
  const description = text(formData, "description");
  const values = { path, title, description };

  const errors: Record<string, string> = {};
  if (!/^\/(?!\/)[a-z0-9\-/]*$/.test(path) || path.length > 200) errors.path = "Use a page path such as / or /products";
  if (!title && !description) errors.title = "Enter a title, a description or both.";
  if (title.length > 200) errors.title = "Up to 200 characters.";
  if (description.length > 400) errors.description = "Up to 400 characters.";
  if (Object.keys(errors).length) return { message: "Please fix the highlighted fields.", errors, values };

  const { error } = await db.from("page_seo").upsert({ path, title: title || null, description: description || null });
  if (error) return { message: `Could not save: ${error.message}`, values };
  refreshSite();
  return { ok: true, message: `Saved SEO details for ${path}` };
}

export async function deleteSeo(path: string) {
  const { db } = await requireAdmin();
  const { error } = await db.from("page_seo").delete().eq("path", path);
  if (error) throw new Error(error.message);
  refreshSite();
}
