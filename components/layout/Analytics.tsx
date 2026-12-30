"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const id = process.env.NEXT_PUBLIC_GA_ID;
type W = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
export const track = (name: string, params: Record<string, string> = {}) => (window as W).gtag?.("event", name, params);

/** GA4 loads only when an ID is set and the visitor accepts. */
export function Analytics() {
  const [consent, setConsent] = useState<string | null>("unknown");
  useEffect(() => {
    queueMicrotask(() => { try { setConsent(localStorage.getItem("analytics-consent")); } catch { setConsent(null); } });
    const click = (e: MouseEvent) => {
      const href = (e.target as Element).closest("a")?.getAttribute("href");
      if (!href) return;
      if (href.startsWith("/demo") || href === "#demo") track("demo_click", { href });
      else if (/^\/(contact|book-a-call)/.test(href)) track("cta_click", { href });
      else if (/^(mailto:|tel:|https:\/\/wa\.me)/.test(href)) track("contact_click", { method: href.split(":")[0] });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  if (!id) return null;
  const choose = (value: string) => { try { localStorage.setItem("analytics-consent", value); } catch {} setConsent(value); };
  if (consent === "yes")
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${id}');`}</Script>
      </>
    );
  if (consent !== null) return null;
  return (
    <div role="region" aria-label="Analytics consent" className="fixed inset-x-4 bottom-4 z-[90] mx-auto flex max-w-xl flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-sm shadow-lg">
      <p className="flex-1">May we use Google Analytics cookies to measure visits?</p>
      <button type="button" className="rounded-full border border-line px-4 py-2" onClick={() => choose("no")}>Decline</button>
      <button type="button" className="rounded-full bg-navy px-4 py-2 text-white" onClick={() => choose("yes")}>Accept</button>
    </div>
  );
}
