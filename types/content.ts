export type Availability = "Available" | "Beta" | "Coming Soon" | "Concept";

export type PreviewKind = "voice" | "analytics" | "rag" | "automation" | "custom";

export type ShapeKey =
  | "healthcare"
  | "finance"
  | "retail"
  | "manufacturing"
  | "education"
  | "realEstate"
  | "logistics"
  | "travel";

export interface Entry {
  slug: string;
  title: string;
  summary: string;
  sortOrder: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface ProductModule extends TitledText {
  id: string;
}

export interface Product extends Entry {
  availability: Availability;
  description: string;
  features: string[];
  benefits: string[];
  useCases: string[];
  capabilities: string[];
  industries: string[];
  modules: ProductModule[];
  preview: PreviewKind;
  image?: string;
  demoSlug?: string;
}

export interface Solution extends Entry {
  headline: string;
  what: string;
  problems: string[];
  capabilities: TitledText[];
  workflow: string[];
  industries: string[];
  products: string[];
  stack: string[];
  demoSlug?: string;
}

export interface Workflow {
  input: string;
  processing: string;
  decision: string;
  action: string;
  result: string;
}

export interface Scenario {
  title: string;
  customer: string;
  assistant: string;
  handoff: string;
}

export interface Industry extends Entry {
  headline: string;
  shape: ShapeKey;
  challenges: TitledText[];
  opportunities: TitledText[];
  buildable: TitledText[];
  workflow: Workflow;
  scenarios: Scenario[];
  oversight: string[];
  products: string[];
  image?: string;
}

export interface Project extends Entry {
  kind: "Internal demonstration" | "Client project";
  stage: string;
  industry: string;
  problem: string;
  solution: string;
  details: string;
  stack: string[];
  preview: PreviewKind;
  image?: string;
  demoUrl?: string;
}

export interface CaseStudy extends Entry {
  project?: string;
  context: string;
  challenge: string;
  approach: string[];
  solution: string;
  results: string;
}

export interface Post extends Entry {
  category: "Insight" | "Guide";
  /** Lightweight markup: "## " headings, "- " bullets, blank line between blocks. */
  body: string;
  publishedAt: string;
  image?: string;
}

/** title = question, summary = answer */
export interface Faq extends Entry {
  category: string;
}

export interface SiteSettings {
  heroHeadline: string;
  heroText: string;
  whoWeAre: string;
  whatWeBuild: string;
  vision: string;
  mission: string;
  approach: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
}
