import type { Entry } from "@/types/content";
import type { ContentTable } from "./repository";

export interface ContentRow {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  status: "draft" | "published" | "archived";
  sort_order: number;
  data: Record<string, unknown> | null;
  seo_title: string | null;
  seo_description: string | null;
  published_at: string | null;
  updated_at: string;
  industry_slug?: string | null;
  project_slug?: string | null;
}

/** Safe defaults so a half-filled admin entry never crashes a public page. */
const defaults: Record<ContentTable, Record<string, unknown>> = {
  products: {
    availability: "Concept", description: "", features: [], benefits: [], useCases: [], capabilities: [],
    industries: [], modules: [], preview: "custom",
  },
  solutions: { headline: "", what: "", problems: [], capabilities: [], workflow: [], industries: [], products: [], stack: [] },
  industries: {
    headline: "", shape: "retail", challenges: [], opportunities: [], buildable: [], scenarios: [], oversight: [],
    products: [], workflow: { input: "", processing: "", decision: "", action: "", result: "" },
  },
  projects: {
    kind: "Internal demonstration", stage: "", industry: "", problem: "", solution: "", details: "", stack: [], preview: "custom",
  },
  case_studies: { context: "", challenge: "", approach: [], solution: "", results: "Not yet measured." },
  blog_posts: { category: "Insight", body: "", publishedAt: "" },
  faqs: { category: "General" },
};

export function rowToEntry<T extends Entry>(table: ContentTable, row: ContentRow): T {
  const extra: Record<string, unknown> = {};
  if (table === "projects") extra.industry = row.industry_slug ?? "";
  if (table === "case_studies") extra.project = row.project_slug ?? undefined;
  if (table === "blog_posts" && row.published_at && !row.data?.publishedAt) {
    extra.publishedAt = row.published_at.slice(0, 10);
  }
  return {
    ...defaults[table],
    ...(row.data ?? {}),
    ...extra,
    slug: row.slug,
    title: row.title,
    summary: row.summary ?? "",
    sortOrder: row.sort_order,
    seoTitle: row.seo_title ?? undefined,
    seoDescription: row.seo_description ?? undefined,
  } as unknown as T;
}

/** Splits a content entry back into table columns (used to generate seed SQL). */
export function entryToRow(table: ContentTable, entry: Entry) {
  const { slug, title, summary, sortOrder, seoTitle, seoDescription, ...data } = entry as Entry & Record<string, unknown>;
  const rest = data as Record<string, unknown>;
  const row: Record<string, unknown> = {
    slug, title, summary, sort_order: sortOrder,
    seo_title: seoTitle ?? null, seo_description: seoDescription ?? null, status: "published",
  };
  if (table === "projects") {
    row.industry_slug = rest.industry || null;
    delete rest.industry;
  }
  if (table === "case_studies") {
    row.project_slug = rest.project || null;
    delete rest.project;
  }
  row.data = rest;
  return row;
}
