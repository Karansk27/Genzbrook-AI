import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/privacy", legal.privacy.title, legal.privacy.intro);

export default function Page() {
  return <LegalPage kind="privacy" />;
}
