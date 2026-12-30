import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/seo/metadata";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("/cookies", legal.cookies.title, legal.cookies.intro);

export default function Page() {
  return <LegalPage kind="cookies" />;
}
