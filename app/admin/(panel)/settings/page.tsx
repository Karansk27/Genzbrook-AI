import { saveSettings } from "@/app/actions/admin";
import { AdminForm } from "@/components/admin/AdminForm";
import { defaultSettings } from "@/content/site";
import { requireAdmin } from "@/lib/admin/auth";
import { settingFields } from "@/lib/admin/settings";

export default async function Settings() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from("site_settings").select("value").eq("key", "site").maybeSingle();
  if (error) throw new Error(error.message);
  const saved = (data?.value ?? {}) as Record<string, string>;
  const initial = Object.fromEntries(settingFields.map((f) => [f.name, saved[f.name] || defaultSettings[f.name]]));

  return (
    <div className="grid max-w-3xl gap-5">
      <h1 className="text-2xl font-bold">Website content</h1>
      <p className="text-ink">Homepage copy and contact details. An empty field falls back to the built-in default.</p>
      <AdminForm
        action={saveSettings}
        initial={initial}
        submitLabel="Save content"
        sections={[{ fields: settingFields.map((f) => ({ name: f.name, label: f.label, help: f.help, type: f.long ? "textarea" : "text" })) }]}
      />
    </div>
  );
}
