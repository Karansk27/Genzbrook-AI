import type { MetadataRoute } from "next";
import { brand, demos } from "@/content/site";
import { getCaseStudies, getIndustries, getPosts, getProducts, getProjects, getSolutions } from "@/lib/content/repository";

export const revalidate = 3600;

const staticPaths = [
  "", "/products", "/products/compare", "/solutions", "/solutions/finder", "/industries", "/portfolio", "/demo",
  "/company", "/company/approach", "/company/technology", "/company/careers", "/resources", "/resources/blog",
  "/resources/case-studies", "/resources/guides", "/resources/faqs", "/resources/glossary", "/resources/documentation", "/contact",
  "/book-a-call", "/project-estimator", "/privacy", "/terms", "/cookies",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, solutions, industries, projects, cases, posts] = await Promise.all([
    getProducts(), getSolutions(), getIndustries(), getProjects(), getCaseStudies(), getPosts(),
  ]);
  const dynamic = [
    ...products.map((p) => `/products/${p.slug}`),
    ...solutions.map((p) => `/solutions/${p.slug}`),
    ...industries.map((p) => `/industries/${p.slug}`),
    ...projects.map((p) => `/portfolio/${p.slug}`),
    ...cases.map((p) => `/resources/case-studies/${p.slug}`),
    ...posts.map((p) => `/resources/blog/${p.slug}`),
    ...demos.map((p) => `/demo/${p.slug}`),
  ];
  return [...staticPaths, ...dynamic].map((path) => ({
    url: `${brand.url.replace(/\/$/, "")}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
