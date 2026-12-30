import type { MetadataRoute } from "next";
import { brand } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Vercel preview deployments stay out of search.
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  const open = { allow: "/", disallow: "/admin" };
  return {
    rules: [
      { userAgent: ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot"], ...open },
      // GPTBot is for model training, separate from ChatGPT Search. Set ALLOW_GPTBOT=false to block it.
      { userAgent: "GPTBot", ...(process.env.ALLOW_GPTBOT === "false" ? { disallow: "/" } : open) },
    ],
    sitemap: `${brand.url}/sitemap.xml`,
  };
}
