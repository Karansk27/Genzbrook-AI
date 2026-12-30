import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/navigation/Header";
import { brand } from "@/content/site";
import { getSettings } from "@/lib/content/repository";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/lib/seo/jsonld";

export const revalidate = 300;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <Providers>
      <a href="#main" className="sr-only z-[100] rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="main">{children}</main>
      <Footer settings={settings} />
      <FloatingWhatsApp whatsapp={settings.whatsapp} />
      <Analytics />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: brand.name, url: brand.url }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: brand.name,
          url: brand.url,
          logo: new URL("/brand/genzbrook-mark.png", brand.url).toString(),
          slogan: brand.tagline,
          description: brand.description,
          ...(settings.email ? { email: settings.email } : {}),
          ...(settings.phone ? { telephone: settings.phone.replace(/\s/g, "") } : {}),
          ...(settings.linkedin ? { sameAs: [settings.linkedin] } : {}),
        }}
      />
    </Providers>
  );
}
