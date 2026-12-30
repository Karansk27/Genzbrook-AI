import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { PostList } from "@/components/sections/PostList";
import { getPosts } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/resources/guides", "AI Guides", "Checklists and how-to guides for planning AI projects.");

export default async function GuidesPage() {
  const posts = (await getPosts()).filter((p) => p.category === "Guide");
  return (
    <>
      <PageHero title="AI Guides" text="Checklists and how-to guides for planning AI projects." crumbs={[{ name: "Resources", href: "/resources" }, { name: "AI Guides", href: "/resources/guides" }]} />
      <section className="section">
        <div className="shell">
          <PostList posts={posts} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
