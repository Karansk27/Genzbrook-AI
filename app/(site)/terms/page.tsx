import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/terms", legal.terms.title, legal.terms.intro);

export default function Page() {
  return <LegalPage kind="terms" />;
}
