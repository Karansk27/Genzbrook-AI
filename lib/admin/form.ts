/** Pure conversion between admin form fields and database rows. No I/O, so it is easy to test. */
import type { FieldDef, Resource } from "./resources";

export const statuses = ["draft", "published", "archived"] as const;
export type Status = (typeof statuses)[number];

export type FormValues = Record<string, string | string[]>;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugify = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");

const one = (values: FormValues, key: string) => {
  const v = values[key];
  return (Array.isArray(v) ? (v[0] ?? "") : (v ?? "")).replace(/\r\n/g, "\n").trim();
};

const lines = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);

/** Images may only come from this site or from your own Supabase storage. */
export function isAllowedImage(url: string, supabaseUrl: string) {
  if (/^\/(?![/\\])[\w\-./]+$/.test(url)) return true;
  return Boolean(supabaseUrl) && url.startsWith(`${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/media/`);
}

const isHttps = (url: string) => {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
};

function parseField(field: FieldDef, values: FormValues, errors: Record<string, string>, supabaseUrl: string): unknown {
  if (field.type === "multi") {
    const v = values[field.name];
    return (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);
  }
  const text = one(values, field.name);
  if (text.length > (field.type === "longtext" ? 40000 : 8000)) errors[field.name] = "This is too long.";

  if (field.type === "lines") return lines(text);

  if (field.type === "records") {
    const columns = field.columns!;
    return lines(text).map((line, row) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length < columns.length || parts.slice(0, columns.length).some((p) => !p)) {
        errors[field.name] = `Line ${row + 1} needs ${columns.length} parts separated by "|": ${columns.join(" | ")}`;
      }
      const record = Object.fromEntries(columns.map((c, i) => [c, i === columns.length - 1 ? parts.slice(i).join(" | ") : (parts[i] ?? "")]));
      if (record.id !== undefined && record.id && !slugPattern.test(record.id)) {
        errors[field.name] = `Line ${row + 1}: the id may only use small letters, numbers and hyphens.`;
      }
      return record;
    });
  }

  if (text && field.type === "select" && Array.isArray(field.options) && !field.options.includes(text)) {
    errors[field.name] = "Choose one of the listed options.";
  }
  if (text && field.type === "image" && !isAllowedImage(text, supabaseUrl)) {
    errors[field.name] = "Upload a file, or use a path on this site such as /brand/picture.png";
  }
  if (text && field.type === "url" && !isHttps(text)) errors[field.name] = "Enter a full https:// address.";
  if (text && field.type === "date" && !(/^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text)))) {
    errors[field.name] = "Use a date like 2026-01-31.";
  }
  return text;
}

export function parseEntryForm(
  resource: Resource,
  values: FormValues,
  existing: Record<string, unknown> = {},
  supabaseUrl = "",
) {
  const errors: Record<string, string> = {};
  const title = one(values, "title");
  const slug = one(values, "slug") || slugify(title);
  const status = one(values, "status") as Status;
  const summary = one(values, "summary");
  const sortOrder = Number(one(values, "sort_order") || 0);
  const seoTitle = one(values, "seo_title");
  const seoDescription = one(values, "seo_description");

  if (!title || title.length > 200) errors.title = "Required, up to 200 characters.";
  if (!slugPattern.test(slug) || slug.length > 80) errors.slug = "Use small letters, numbers and hyphens, up to 80 characters.";
  if (!statuses.includes(status)) errors.status = "Choose a status.";
  if (!Number.isInteger(sortOrder) || Math.abs(sortOrder) > 100000) errors.sort_order = "Use a whole number.";
  if (seoTitle.length > 200) errors.seo_title = "Up to 200 characters.";
  if (seoDescription.length > 400) errors.seo_description = "Up to 400 characters.";
  if (status === "published" && !summary) errors.summary = "Required before publishing.";

  // Keys the form does not know about are kept, so nothing is lost on save.
  const data: Record<string, unknown> = structuredClone(existing);
  const columns: Record<string, string | null> = {};

  for (const field of resource.fields) {
    const value = parseField(field, values, errors, supabaseUrl);
    const empty = Array.isArray(value) ? value.length === 0 : !value;
    if (field.required && status === "published" && empty) errors[field.name] ??= "Required before publishing.";

    if (field.column) {
      columns[field.column] = (value as string) || null;
      delete data[field.name];
      continue;
    }
    const [key, child] = field.name.split(".");
    if (child) {
      data[key] = { ...(data[key] as Record<string, unknown> | undefined), [child]: value };
    } else if (empty && (field.type === "image" || field.type === "url" || field.type === "select" || field.type === "date")) {
      delete data[key];
    } else {
      data[key] = value;
    }
  }

  if (Object.keys(errors).length) return { ok: false as const, errors };
  return {
    ok: true as const,
    row: {
      slug, title, summary, status, sort_order: sortOrder,
      seo_title: seoTitle || null, seo_description: seoDescription || null,
      data, ...columns,
    },
  };
}

/** The reverse direction: a stored row becomes the strings shown in the form. */
export function toFormValues(resource: Resource, row: Record<string, unknown> | null): FormValues {
  if (!row) return { status: "draft", sort_order: "0" };
  const data = (row.data ?? {}) as Record<string, unknown>;
  const out: FormValues = {
    title: String(row.title ?? ""),
    slug: String(row.slug ?? ""),
    summary: String(row.summary ?? ""),
    status: String(row.status ?? "draft"),
    sort_order: String(row.sort_order ?? 0),
    seo_title: String(row.seo_title ?? ""),
    seo_description: String(row.seo_description ?? ""),
  };
  const flat = (v: unknown) => String(v ?? "").replace(/\s*\n\s*/g, " ");

  for (const field of resource.fields) {
    const [key, child] = field.name.split(".");
    let value: unknown = field.column ? row[field.column] : data[key];
    if (child) value = (value as Record<string, unknown> | undefined)?.[child];

    if (field.type === "multi") out[field.name] = Array.isArray(value) ? value.map(String) : [];
    else if (field.type === "lines") out[field.name] = Array.isArray(value) ? value.map(flat).join("\n") : "";
    else if (field.type === "records") {
      out[field.name] = Array.isArray(value)
        ? value.map((r) => field.columns!.map((c) => flat((r as Record<string, unknown>)[c])).join(" | ")).join("\n")
        : "";
    } else out[field.name] = String(value ?? "");
  }
  return out;
}
