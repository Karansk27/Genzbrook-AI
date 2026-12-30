import { test } from "node:test";
import assert from "node:assert/strict";
import { buildDocs, search, tokenize, type Doc } from "@/lib/assistant/search";

const docs: Doc[] = [
  { title: "AI Voice Agent", url: "/products/voice", summary: "Answers phone calls.", text: "Answers phone calls and books appointments in several languages." },
  { title: "Data Intelligence", url: "/solutions/data", summary: "Dashboards and analysis.", text: "Dashboards, forecasts and clean data." },
  { title: "Do you work outside India?", url: "/resources/faqs", summary: "Yes, remotely with scheduled calls.", text: "Working remotely" },
];

test("tokenize drops stop words and keeps Tamil and Hindi letters", () => {
  assert.deepEqual(tokenize("What services do you offer?"), ["services", "offer"]);
  assert.deepEqual(tokenize("எங்கள் சேவைகள்"), ["எங்கள்", "சேவைகள்"]);
});

test("title matches outrank body matches", () => {
  const [top] = search("voice", docs);
  assert.equal(top.doc.url, "/products/voice");
});

test("word forms and two-term queries are found", () => {
  const [top] = search("dashboard forecast", docs);
  assert.equal(top.doc.url, "/solutions/data");
});

test("nothing matches gives an empty list, not a guess", () => {
  assert.deepEqual(search("cryptocurrency mining", docs), []);
  assert.deepEqual(search("what do you do?", docs), []);
});

test("results are capped", () => {
  assert.ok(search("agent calls data remotely", docs, 2).length <= 2);
});

test("buildDocs links glossary terms to their anchors", () => {
  const built = buildDocs({
    faqs: [], solutions: [], products: [], industries: [],
    glossary: [{ term: "RAG", slug: "rag", definition: "Find passages, then answer." }],
  });
  assert.equal(built[0].url, "/resources/glossary#rag");
  assert.equal(search("rag passages", built)[0].doc.title, "RAG");
});
