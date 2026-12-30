import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { PostList } from "@/components/sections/PostList";
import { getPosts } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/resources/blog", "Blog & Insights", "Notes from Genzbrook AI on building practical AI, automation and data solutions.");

export default async function BlogPage() {
  const posts = (await getPosts()).filter((p) => p.category === "Insight");
  return (
    <>
      <PageHero title="Blog & Insights" text="Notes on building practical AI." crumbs={[{ name: "Resources", href: "/resources" }, { name: "Blog & Insights", href: "/resources/blog" }]} />
      <section className="section">
        <div className="shell">
          <PostList posts={posts} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
