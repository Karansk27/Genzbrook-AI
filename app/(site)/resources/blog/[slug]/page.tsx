import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { formatDate, readingMinutes } from "@/components/sections/PostList";
import { brand } from "@/content/site";
import { getPosts } from "@/lib/content/repository";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { RichText } from "@/lib/utils/richText";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

const find = async (slug: string) => (await getPosts()).find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find((await params).slug);
  if (!post) return {};
  return pageMetadata(`/resources/blog/${post.slug}`, post.seoTitle || post.title, post.seoDescription || post.summary);
}

export default async function PostPage({ params }: Props) {
  const post = await find((await params).slug);
  if (!post) notFound();
  const section = post.category === "Guide" ? { name: "AI Guides", href: "/resources/guides" } : { name: "Blog & Insights", href: "/resources/blog" };

  return (
    <>
      <PageHero title={post.title} text={post.summary} crumbs={[section, { name: post.title, href: `/resources/blog/${post.slug}` }]}>
        <p className="text-sm text-ink">
          By {brand.name} · {formatDate(post.publishedAt)} · {readingMinutes(post.body)} min read
        </p>
      </PageHero>
      <article className="section">
        <div className="shell !max-w-3xl">
          {post.image && (
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src={post.image} alt="" fill className="object-cover" sizes="(max-width: 800px) 100vw, 768px" />
            </div>
          )}
          <RichText source={post.body} />
        </div>
      </article>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.publishedAt,
          author: { "@type": "Organization", name: brand.name },
          mainEntityOfPage: new URL(`/resources/blog/${post.slug}`, brand.url).toString(),
        }}
      />
    </>
  );
}
