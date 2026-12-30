import Link from "next/link";
import { brand } from "@/content/site";
import { JsonLd } from "@/lib/seo/jsonld";

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink">
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((item, i) => (
          <li key={item.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="font-medium text-navy">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-link hover:underline">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: new URL(item.href, brand.url).toString(),
          })),
        }}
      />
    </nav>
  );
}
