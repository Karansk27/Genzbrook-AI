import type { Metadata } from "next";
import { brand } from "@/content/site";
import { getPageSeo } from "@/lib/content/repository";

/** Page metadata with canonical URL. Entries saved under Admin > SEO override the defaults. */
export async function pageMetadata(path: string, title: string, description: string): Promise<Metadata> {
  const override = await getPageSeo(path);
  const finalTitle = override?.title || title;
  const finalDescription = override?.description || description;
  return {
    title: path === "/" ? { absolute: finalTitle } : finalTitle,
    description: finalDescription,
    alternates: { canonical: path },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url: path,
      siteName: brand.name,
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: finalTitle, description: finalDescription },
  };
}
