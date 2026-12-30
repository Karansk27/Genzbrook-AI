import "server-only";
import { cache } from "react";
import { caseStudies } from "@/content/projects";
import { faqs } from "@/content/faqs";
import { industries } from "@/content/industries";
import { posts } from "@/content/posts";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { defaultSettings } from "@/content/site";
import { solutions } from "@/content/solutions";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { CaseStudy, Entry, Faq, Industry, Post, Product, Project, SiteSettings, Solution } from "@/types/content";
import { rowToEntry, type ContentRow } from "./mapping";

export type ContentTable =
  | "products"
  | "solutions"
  | "industries"
  | "projects"
  | "case_studies"
  | "blog_posts"
  | "faqs";

/**
 * Source of truth: Supabase when configured, otherwise the files in /content.
 * A failing database throws on purpose, so a bad deploy is visible and ISR keeps the last good page.
 */
async function list<T extends Entry>(table: ContentTable, local: T[]): Promise<T[]> {
  if (!isSupabaseConfigured) return [...local].sort((a, b) => a.sortOrder - b.sortOrder);

  const { data, error } = await createPublicClient()
    .from(table)
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(`Could not read "${table}" from Supabase (${error.message}). Have the migrations and seed been run?`);
  }
  return (data as ContentRow[]).map((row) => rowToEntry<T>(table, row));
}

export const getProducts = cache(() => list<Product>("products", products));
export const getSolutions = cache(() => list<Solution>("solutions", solutions));
export const getIndustries = cache(() => list<Industry>("industries", industries));
export const getProjects = cache(() => list<Project>("projects", projects));
export const getCaseStudies = cache(() => list<CaseStudy>("case_studies", caseStudies));
export const getPosts = cache(() => list<Post>("blog_posts", posts));
export const getFaqs = cache(() => list<Faq>("faqs", faqs));

export const getSettings = cache(async (): Promise<SiteSettings> => {
  if (!isSupabaseConfigured) return defaultSettings;
  const { data, error } = await createPublicClient()
    .from("site_settings")
    .select("value")
    .eq("key", "site")
    .maybeSingle();
  if (error) throw new Error(`Could not read site settings (${error.message}).`);
  const saved = (data?.value ?? {}) as Partial<SiteSettings>;
  // Empty strings in the database fall back to environment or default values.
  const filled = Object.fromEntries(Object.entries(saved).filter(([, v]) => typeof v === "string" && v.trim()));
  return { ...defaultSettings, ...filled };
});

export const getPageSeo = cache(async (path: string) => {
  if (!isSupabaseConfigured) return null;
  const { data } = await createPublicClient().from("page_seo").select("title, description").eq("path", path).maybeSingle();
  return data as { title: string | null; description: string | null } | null;
});
