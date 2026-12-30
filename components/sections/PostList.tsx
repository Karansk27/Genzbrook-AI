import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import type { Post } from "@/types/content";

export const formatDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(date);
};

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 200));

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className="surface p-8 text-ink">Nothing is published here yet.</p>;
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {posts.map((post, i) => (
        <li key={post.slug} className="relative">
          <Reveal delay={(i % 2) * 0.08} className="h-full">
            <SpotlightCard className="flex h-full flex-col p-7">
              <p className="text-sm text-ink">
                {post.category} · {formatDate(post.publishedAt)} · {readingMinutes(post.body)} min read
              </p>
              <h2 className="mt-3 text-xl font-bold">
                <Link href={`/resources/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-link">{post.title}</Link>
              </h2>
              <p className="mt-3 leading-7 text-ink">{post.summary}</p>
            </SpotlightCard>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
