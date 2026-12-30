import { saveEntry } from "@/app/actions/admin";
import type { SupabaseClient } from "@supabase/supabase-js";
import { toFormValues } from "@/lib/admin/form";
import type { Resource } from "@/lib/admin/resources";
import { AdminForm, type AdminField } from "./AdminForm";

const choice = (value: string) => ({ value, label: value });

/** Server component: loads option lists, then renders the client form. */
export async function EntryEditor({
  db,
  resourceKey,
  resource,
  row,
}: {
  db: SupabaseClient;
  resourceKey: string;
  resource: Resource;
  row: Record<string, unknown> | null;
}) {
  const fields: AdminField[] = await Promise.all(
    resource.fields.map(async (field) => {
      let choices: AdminField["choices"];
      if (Array.isArray(field.options)) choices = field.options.map(choice);
      else if (field.options && "from" in field.options) {
        const { data } = await db.from(field.options.from).select("slug, title").order("sort_order");
        choices = (data ?? []).map((o) => ({ value: o.slug as string, label: o.title as string }));
      }
      // Required-to-publish is checked on the server, so drafts can be saved half finished.
      const { name, label, type, help, columns } = field;
      return { name, label: field.required ? `${label} (needed to publish)` : label, type, help, columns, choices };
    }),
  );

  return (
    <AdminForm
      action={saveEntry.bind(null, resourceKey, row ? (row.id as string) : null)}
      initial={toFormValues(resource, row)}
      submitLabel="Save"
      cancelHref={`/admin/content/${resourceKey}`}
      sections={[
        {
          title: "Basics",
          fields: [
            { name: "title", label: resource.titleLabel, type: "text", required: true },
            { name: "slug", label: "Slug (web address)", type: "text", help: "Leave empty to create it from the title. Changing it later changes the page address." },
            { name: "summary", label: resource.summaryLabel, type: "textarea" },
            { name: "status", label: "Visibility", type: "select", required: true, choices: [{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }, { value: "archived", label: "Archived" }] },
            { name: "sort_order", label: "Sort order", type: "number", help: "Smaller numbers show first." },
          ],
        },
        { title: "Details", fields },
        {
          title: "Search engines",
          fields: [
            { name: "seo_title", label: "SEO title", type: "text" },
            { name: "seo_description", label: "SEO description", type: "textarea" },
          ],
        },
      ]}
    />
  );
}
