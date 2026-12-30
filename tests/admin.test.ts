import assert from "node:assert/strict";
import { test } from "node:test";
import { industries } from "../content/industries";
import { faqs } from "../content/faqs";
import { posts } from "../content/posts";
import { products } from "../content/products";
import { caseStudies, projects } from "../content/projects";
import { solutions } from "../content/solutions";
import { isAllowedImage, parseEntryForm, slugify, toFormValues } from "../lib/admin/form";
import { resources } from "../lib/admin/resources";
import { parseSettings } from "../lib/admin/settings";
import { detectImage } from "../lib/admin/upload";
import { entryToRow } from "../lib/content/mapping";
import type { Entry } from "../types/content";

const seed: Record<string, Entry[]> = {
  products, solutions, industries, projects, "case-studies": caseStudies, blog: posts, faqs,
};

/** Opening and saving a seeded entry in the admin must not change it. */
for (const [key, entries] of Object.entries(seed)) {
  test(`${key}: every seeded entry survives an edit and save unchanged`, () => {
    const resource = resources[key];
    for (const entry of entries) {
      const row = entryToRow(resource.table, structuredClone(entry));
      const data = row.data as Record<string, unknown>;
      const parsed = parseEntryForm(resource, toFormValues(resource, row), data);
      assert.ok(parsed.ok, `${entry.slug}: ${JSON.stringify(!parsed.ok && parsed.errors)}`);
      assert.deepEqual(parsed.row.data, JSON.parse(JSON.stringify(data)), entry.slug);
      assert.equal(parsed.row.slug, entry.slug);
      assert.equal(parsed.row.summary, entry.summary);
    }
  });
}

test("drafts may be incomplete, published entries may not", () => {
  const base = { title: "New industry", status: "draft" };
  assert.ok(parseEntryForm(resources.industries, base).ok);
  const published = parseEntryForm(resources.industries, { ...base, status: "published" });
  assert.ok(!published.ok);
  assert.ok(published.errors.headline);
  assert.ok(published.errors["workflow.input"]);
});

test("record lines with missing parts are rejected", () => {
  const result = parseEntryForm(resources.solutions, { title: "X", status: "draft", capabilities: "Only a title" });
  assert.ok(!result.ok);
  assert.match(result.errors.capabilities, /title \| text/);
});

test("slugs are generated and validated", () => {
  assert.equal(slugify("AI Voice & WhatsApp Agent!"), "ai-voice-whatsapp-agent");
  assert.ok(!parseEntryForm(resources.faqs, { title: "Q", slug: "../admin", status: "draft" }).ok);
});

test("only local or own-storage images and https links are accepted", () => {
  const db = "https://abc.supabase.co";
  assert.ok(isAllowedImage("/brand/genzbrook-mark.png", db));
  assert.ok(isAllowedImage(`${db}/storage/v1/object/public/media/products/a.png`, db));
  assert.ok(!isAllowedImage("//evil.example/a.png", db));
  assert.ok(!isAllowedImage("https://evil.example/a.png", db));
  const link = parseEntryForm(resources.projects, { title: "P", status: "draft", demoUrl: "javascript:alert(1)" });
  assert.ok(!link.ok && link.errors.demoUrl);
});

test("uploads are identified by content, not by name", () => {
  assert.equal(detectImage(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10]))?.ext, "png");
  assert.equal(detectImage(new TextEncoder().encode("<svg onload=alert(1)>")), null);
});

test("site settings validate contact details", () => {
  assert.ok(parseSettings({ email: "", phone: "" }).ok);
  const bad = parseSettings({ email: "x", linkedin: "javascript:alert(1)" });
  assert.ok(!bad.ok);
  assert.ok(bad.errors.email && bad.errors.linkedin);
});
