import { demos } from "@/content/site";
import type { ContentTable } from "@/lib/content/repository";

export type FieldType = "text" | "textarea" | "longtext" | "lines" | "records" | "select" | "multi" | "image" | "url" | "date";

export interface FieldDef {
  /** Path inside "data". A dot means one level of nesting, e.g. "workflow.input". */
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  /** Needed before the entry can be published. */
  required?: boolean;
  /** Fixed choices, or a list loaded from another table. */
  options?: readonly string[] | { from: "industries" | "products" | "projects" };
  /** Column keys for "records" fields, in order. */
  columns?: readonly string[];
  /** Stored in its own table column instead of "data". */
  column?: "industry_slug" | "project_slug";
}

export interface Resource {
  table: ContentTable;
  label: string;
  singular: string;
  titleLabel: string;
  summaryLabel: string;
  publicPath?: (slug: string) => string;
  fields: FieldDef[];
}

const demoSlugs = demos.map((d) => d.slug);
const previews = ["voice", "analytics", "rag", "automation", "custom"] as const;
const titled = ["title", "text"] as const;

export const resources: Record<string, Resource> = {
  products: {
    table: "products", label: "Products", singular: "product", titleLabel: "Product name", summaryLabel: "Short description",
    publicPath: (s) => `/products/${s}`,
    fields: [
      { name: "availability", label: "Product status", type: "select", options: ["Available", "Beta", "Coming Soon", "Concept"], required: true, help: "Only choose Available or Beta when people can really use it." },
      { name: "description", label: "Introduction", type: "textarea", required: true },
      { name: "features", label: "Key features", type: "lines", required: true },
      { name: "benefits", label: "Benefits", type: "lines" },
      { name: "useCases", label: "Supported use cases", type: "lines" },
      { name: "capabilities", label: "Technical capabilities", type: "lines" },
      { name: "industries", label: "Industries", type: "multi", options: { from: "industries" } },
      { name: "modules", label: "Modules", type: "records", columns: ["id", "title", "text"], help: "The id becomes the page anchor, for example: voice" },
      { name: "preview", label: "Interface preview style", type: "select", options: previews },
      { name: "image", label: "Screenshot", type: "image", help: "Replaces the illustrated preview." },
      { name: "demoSlug", label: "Linked demo", type: "select", options: demoSlugs },
    ],
  },
  solutions: {
    table: "solutions", label: "Solutions", singular: "solution", titleLabel: "Solution name", summaryLabel: "Summary",
    publicPath: (s) => `/solutions/${s}`,
    fields: [
      { name: "headline", label: "Page headline", type: "text", required: true },
      { name: "what", label: "What the solution is", type: "textarea", required: true },
      { name: "problems", label: "Problems addressed", type: "lines" },
      { name: "capabilities", label: "Key capabilities", type: "records", columns: titled },
      { name: "workflow", label: "Workflow steps", type: "lines" },
      { name: "industries", label: "Industry applications", type: "multi", options: { from: "industries" } },
      { name: "products", label: "Related products", type: "multi", options: { from: "products" } },
      { name: "stack", label: "Technology stack", type: "lines" },
      { name: "demoSlug", label: "Linked demo", type: "select", options: demoSlugs },
    ],
  },
  industries: {
    table: "industries", label: "Industries", singular: "industry", titleLabel: "Industry name", summaryLabel: "Short description",
    publicPath: (s) => `/industries/${s}`,
    fields: [
      { name: "headline", label: "Page headline", type: "text", required: true },
      { name: "shape", label: "Illustration", type: "select", required: true, options: ["healthcare", "finance", "retail", "manufacturing", "education", "realEstate", "logistics", "travel"] },
      { name: "challenges", label: "Industry challenges", type: "records", columns: titled, required: true },
      { name: "opportunities", label: "What AI can do", type: "records", columns: titled },
      { name: "buildable", label: "Solutions we can build", type: "records", columns: titled },
      { name: "workflow.input", label: "Workflow: customer input", type: "text", required: true },
      { name: "workflow.processing", label: "Workflow: AI processing", type: "text", required: true },
      { name: "workflow.decision", label: "Workflow: intelligent decision", type: "text", required: true },
      { name: "workflow.action", label: "Workflow: action", type: "text", required: true },
      { name: "workflow.result", label: "Workflow: result", type: "text", required: true },
      { name: "scenarios", label: "Sample scenarios", type: "records", columns: ["title", "customer", "assistant", "handoff"] },
      { name: "oversight", label: "Privacy, compliance and human oversight", type: "lines" },
      { name: "products", label: "Related products", type: "multi", options: { from: "products" } },
    ],
  },
  projects: {
    table: "projects", label: "Portfolio", singular: "project", titleLabel: "Project title", summaryLabel: "Summary",
    publicPath: (s) => `/portfolio/${s}`,
    fields: [
      { name: "kind", label: "Type", type: "select", options: ["Internal demonstration", "Client project"], required: true, help: "Only publish client work you have permission to show." },
      { name: "stage", label: "Stage", type: "text", required: true },
      { name: "industry", label: "Industry", type: "select", options: { from: "industries" }, column: "industry_slug", required: true },
      { name: "problem", label: "Problem statement", type: "textarea", required: true },
      { name: "solution", label: "Solution", type: "textarea", required: true },
      { name: "details", label: "Project details", type: "textarea" },
      { name: "stack", label: "Technology stack", type: "lines" },
      { name: "preview", label: "Interface preview style", type: "select", options: previews },
      { name: "image", label: "Screenshot", type: "image" },
      { name: "demoUrl", label: "Demo link", type: "url", help: "Must start with https://" },
    ],
  },
  "case-studies": {
    table: "case_studies", label: "Case studies", singular: "case study", titleLabel: "Title", summaryLabel: "Summary",
    publicPath: (s) => `/resources/case-studies/${s}`,
    fields: [
      { name: "project", label: "Related project", type: "select", options: { from: "projects" }, column: "project_slug" },
      { name: "context", label: "Context", type: "textarea", required: true },
      { name: "challenge", label: "Challenge", type: "textarea", required: true },
      { name: "approach", label: "Approach", type: "lines" },
      { name: "solution", label: "Solution", type: "textarea", required: true },
      { name: "results", label: "Results", type: "textarea", required: true, help: "Only measured results. Otherwise write: Not yet measured." },
    ],
  },
  blog: {
    table: "blog_posts", label: "Blog", singular: "post", titleLabel: "Title", summaryLabel: "Excerpt",
    publicPath: (s) => `/resources/blog/${s}`,
    fields: [
      { name: "category", label: "Category", type: "select", options: ["Insight", "Guide"], required: true },
      { name: "publishedAt", label: "Publish date", type: "date" },
      { name: "body", label: "Article", type: "longtext", required: true, help: "Start a heading with \"## \" and a bullet with \"- \". Leave a blank line between blocks." },
      { name: "image", label: "Cover image", type: "image" },
    ],
  },
  faqs: {
    table: "faqs", label: "FAQs", singular: "FAQ", titleLabel: "Question", summaryLabel: "Answer",
    fields: [{ name: "category", label: "Category", type: "text", required: true }],
  },
};

export const getResource = (key: string) => (Object.hasOwn(resources, key) ? resources[key] : null);
