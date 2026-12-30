"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { automations, businessTypes, challenges, recommend, type AutomationKey, type ChallengeKey } from "@/lib/finder";
import { cn } from "@/lib/utils/cn";
import type { Product, Solution } from "@/types/content";

function Choice({ legend, name, options, value, onChange }: {
  legend: string;
  name: string;
  options: [string, string][];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="surface p-6">
      <legend className="float-left mb-4 w-full font-display font-bold">{legend}</legend>
      <div className="clear-left flex flex-wrap gap-2">
        {options.map(([key, label]) => (
          <label
            key={key}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue",
              value === key ? "border-blue bg-[#1a6fa6] text-white" : "border-line hover:bg-mist",
            )}
          >
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function SolutionFinder({ solutions, products, industries }: {
  solutions: Solution[];
  products: Product[];
  industries: { slug: string; title: string }[];
}) {
  const [industry, setIndustry] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [challenge, setChallenge] = useState("");
  const [automation, setAutomation] = useState("");

  const [copied, setCopied] = useState(false);

  const answered = [industry, businessType, challenge, automation].filter(Boolean).length;
  const industryTitle = industries.find((i) => i.slug === industry)?.title ?? "";
  const challengeTitle = challenge ? challenges[challenge as ChallengeKey] : "";
  const automationTitle = automation ? automations[automation as AutomationKey] : "";

  const reset = () => {
    setIndustry("");
    setBusinessType("");
    setChallenge("");
    setAutomation("");
    setCopied(false);
  };

  const copySummary = async (lines: string[]) => {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const results = answered === 4
    ? recommend(
        {
          industry,
          industryName: industries.find((i) => i.slug === industry)?.title ?? "your industry",
          businessType: businessType as (typeof businessTypes)[number],
          challenge: challenge as ChallengeKey,
          automation: automation as AutomationKey,
        },
        solutions,
      )
    : [];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Choice legend="1. Your industry" name="industry" value={industry} onChange={setIndustry} options={industries.map((i) => [i.slug, i.title])} />
        <Choice legend="2. Business type" name="businessType" value={businessType} onChange={setBusinessType} options={businessTypes.map((b) => [b, b])} />
        <Choice legend="3. Main challenge" name="challenge" value={challenge} onChange={setChallenge} options={Object.entries(challenges)} />
        <Choice legend="4. What would you like to automate?" name="automation" value={automation} onChange={setAutomation} options={Object.entries(automations)} />
      </form>

      <div className="lg:sticky lg:top-28" aria-live="polite">
        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full bg-gradient-to-r from-blue to-teal transition-all duration-500" style={{ width: `${(answered / 4) * 100}%` }} />
        </div>
        {answered < 4 ? (
          <p className="surface p-6 text-ink">Answer all four questions to see recommendations. {4 - answered} to go.</p>
        ) : (
          <>
          <div className="surface mb-4 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="tech-label text-link">Your summary</p>
                <h2 className="mt-1 text-lg font-bold">{results.length > 0 ? `${results.length} option${results.length > 1 ? "s" : ""} for ${industryTitle}` : `No close match for ${industryTitle}`}</h2>
              </div>
              <button type="button" onClick={reset} className="text-sm font-semibold text-link underline">Start over</button>
            </div>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-ink">Industry</dt><dd className="font-semibold">{industryTitle}</dd></div>
              <div><dt className="text-ink">Business type</dt><dd className="font-semibold">{businessType}</dd></div>
              <div><dt className="text-ink">Main challenge</dt><dd className="font-semibold">{challengeTitle}</dd></div>
              <div><dt className="text-ink">Wants to automate</dt><dd className="font-semibold">{automationTitle}</dd></div>
            </dl>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  copySummary([
                    "Solution finder summary",
                    `Industry: ${industryTitle}`,
                    `Business type: ${businessType}`,
                    `Main challenge: ${challengeTitle}`,
                    `Wants to automate: ${automationTitle}`,
                    `Suggested: ${results.map((r) => r.solution.title).join(", ") || "none"}`,
                  ])
                }
                className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-blue hover:text-link"
              >
                {copied ? "Copied" : "Copy summary"}
              </button>
              <span className="text-xs text-ink">Paste it into an enquiry or a call request.</span>
            </div>
          </div>
          <ol className="space-y-4">
            {results.map((r, i) => (
              <motion.li
                key={r.solution.slug}
                data-reveal
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn("surface p-6", i === 0 && "!border-blue")}
              >
                <p className="tech-label text-link">{i === 0 ? "Best match" : "Also relevant"}</p>
                <h2 className="mt-1 text-xl font-bold">{r.solution.title}</h2>
                <p className="mt-2 text-sm leading-7 text-ink">{r.solution.summary}</p>
                <h3 className="mt-4 text-sm font-bold">Why this was recommended</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 marker:text-teal">
                  {r.reasons.map((reason) => <li key={reason}>{reason}</li>)}
                </ul>
                {r.solution.products.length > 0 && (
                  <p className="mt-4 text-sm">
                    Related:{" "}
                    {products.filter((p) => r.solution.products.includes(p.slug)).map((p, j) => (
                      <span key={p.slug}>
                        {j > 0 && ", "}
                        <Link href={`/products/${p.slug}`} className="font-medium text-link underline">{p.title}</Link>
                        <span className="text-ink"> ({p.availability})</span>
                      </span>
                    ))}
                  </p>
                )}
                <div className="mt-5">
                  <ButtonLink href={`/solutions/${r.solution.slug}`} size="sm" variant="secondary">View solution</ButtonLink>
                </div>
              </motion.li>
            ))}
            <li>
              <ButtonLink href="/book-a-call">Discuss these with us</ButtonLink>
            </li>
          </ol>
          </>
        )}
      </div>
    </div>
  );
}
