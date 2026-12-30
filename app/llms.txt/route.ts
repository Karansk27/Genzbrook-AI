import { solutions } from "@/content/solutions";
import { brand } from "@/content/site";
import { getIndustries, getProducts, getSettings } from "@/lib/content/repository";

export const revalidate = 3600;

export async function GET() {
  const [products, s, industries] = await Promise.all([getProducts(), getSettings(), getIndustries()]);
  const body = [
    `# ${brand.name}`, `> ${brand.description}`, "", "## Products",
    ...products.map((p) => `- [${p.title}](${brand.url}/products/${p.slug}) (${p.availability}): ${p.summary}`),
    "", "## Solutions",
    ...solutions.map((x) => `- [${x.title}](${brand.url}/solutions/${x.slug}): ${x.summary}`),
    "", "## Industries",
    ...industries.map((x) => `- [${x.title}](${brand.url}/industries/${x.slug})`),
    "", "## More",
    `- [FAQs](${brand.url}/resources/faqs)`, `- [Blog](${brand.url}/resources/blog)`, `- [Company](${brand.url}/company)`,
    "", "## Contact", `- Email: ${s.email}`, `- Phone and WhatsApp: ${s.phone}`, `- LinkedIn: ${s.linkedin}`, "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
