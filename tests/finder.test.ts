import assert from "node:assert/strict";
import { test } from "node:test";
import { industries } from "../content/industries";
import { products } from "../content/products";
import { projects } from "../content/projects";
import { solutions } from "../content/solutions";
import { automations, challenges, recommend, type AutomationKey, type ChallengeKey } from "../lib/finder";

test("every answer combination gives at least one explained recommendation", () => {
  for (const challenge of Object.keys(challenges) as ChallengeKey[]) {
    for (const automation of Object.keys(automations) as AutomationKey[]) {
      const out = recommend({ industry: "healthcare", industryName: "Healthcare", businessType: "Startup", challenge, automation }, solutions);
      assert.ok(out.length >= 1 && out.length <= 3, `${challenge} / ${automation}`);
      assert.ok(out.every((r) => r.reasons.length > 0));
    }
  }
});

test("content only refers to entries that exist", () => {
  const industrySlugs = new Set(industries.map((i) => i.slug));
  const productSlugs = new Set(products.map((p) => p.slug));
  for (const s of solutions) {
    s.industries.forEach((i) => assert.ok(industrySlugs.has(i), `${s.slug}: ${i}`));
    s.products.forEach((p) => assert.ok(productSlugs.has(p), `${s.slug}: ${p}`));
  }
  industries.forEach((i) => i.products.forEach((p) => assert.ok(productSlugs.has(p), `${i.slug}: ${p}`)));
  products.forEach((p) => p.industries.forEach((i) => assert.ok(industrySlugs.has(i), `${p.slug}: ${i}`)));
  projects.forEach((p) => assert.ok(industrySlugs.has(p.industry), p.slug));
});
