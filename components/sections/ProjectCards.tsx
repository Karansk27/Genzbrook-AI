import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { ProductPreview } from "@/components/products/ProductPreview";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import type { Project } from "@/types/content";

export function ProjectCards({ projects, industryNames }: { projects: Project[]; industryNames: Record<string, string> }) {
  if (!projects.length) {
    return <p className="surface p-8 text-ink">No projects are published yet.</p>;
  }
  return (
    <ul className="space-y-6">
      {projects.map((p) => (
        <li key={p.slug}>
          <Reveal>
            <article className="surface grid grid-cols-1 gap-8 p-6 md:p-9 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={p.kind === "Client project" ? "Beta" : "Concept"}>{p.kind}</Badge>
                  {p.stage && <Badge tone="Coming Soon">{p.stage}</Badge>}
                  <span className="text-sm text-ink">{industryNames[p.industry] ?? p.industry}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">{p.title}</h3>
                <dl className="mt-5 space-y-4 text-[0.95rem] leading-7">
                  <div>
                    <dt className="font-semibold">Problem</dt>
                    <dd className="text-ink">{p.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Solution</dt>
                    <dd className="text-ink">{p.solution}</dd>
                  </div>
                </dl>
                <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="tech-label rounded-md border border-line bg-soft px-2 py-1">{s}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink href={`/portfolio/${p.slug}`} variant="secondary">Project details</ButtonLink>
                  {p.demoUrl && <ButtonLink href={p.demoUrl} external>Open demo</ButtonLink>}
                </div>
              </div>
              <Link href={`/portfolio/${p.slug}`} className="self-center" tabIndex={-1} aria-hidden="true">
                <ProductPreview kind={p.preview} image={p.image} title={p.title} />
              </Link>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
