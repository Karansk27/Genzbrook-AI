import type { Post } from "@/types/content";

export const posts: Post[] = [
  {
    slug: "choosing-your-first-automation",
    title: "How to choose your first AI automation",
    summary: "Pick a task that is frequent, well understood and safe to get wrong once.",
    category: "Insight",
    publishedAt: "2026-12-14",
    sortOrder: 1,
    body: `The best first project is rarely the most ambitious one. It is the one where you can tell quickly whether it works.

## Look for three things

- It happens many times a week
- Someone can describe the correct outcome in a few sentences
- A mistake can be caught and corrected before it causes harm

## Write down the baseline

Before building anything, note how long the task takes today and how often it goes wrong. Without that, you cannot say whether the new version is better.

## Keep a person in the loop

Start with the system suggesting and a person approving. Move steps to fully automatic only when the logs show it is safe.`,
  },
  {
    slug: "rag-in-plain-language",
    title: "RAG, explained without the jargon",
    summary: "Why retrieving your documents first makes answers more reliable, and where it still fails.",
    category: "Insight",
    publishedAt: "2026-12-14",
    sortOrder: 2,
    body: `A language model on its own answers from what it learned in training. It has not read your leave policy or your price list.

## Retrieval first, then answer

Retrieval-augmented generation searches your documents for relevant passages and hands them to the model along with the question. The model answers from those passages and can point to them.

## Where it goes wrong

- The right passage is never retrieved because the document was split badly
- Two versions of a policy are both indexed
- The model fills a gap instead of saying it does not know

## What helps

Keep sources current, test with real questions and show citations so readers can check.`,
  },
  {
    slug: "ai-readiness-checklist",
    title: "AI readiness checklist for small businesses",
    summary: "Ten questions to answer before you spend on an AI project.",
    category: "Guide",
    publishedAt: "2026-12-14",
    sortOrder: 3,
    body: `Answer these honestly. A "no" is not a blocker, it is the first thing to fix.

## Process

- Can you describe the task step by step?
- Do you know how often it happens?
- Who owns it today?

## Data

- Is the information the system needs written down?
- Is it current and in one place?
- Are you allowed to use it for this purpose?

## People and risk

- Who reviews the output?
- What happens when it is wrong?
- How will customers reach a human?
- What would make you switch it off?`,
  },
  {
    slug: "human-handoff-guide",
    title: "Guide: designing a good human handoff",
    summary: "The moment an assistant passes a conversation to your team matters most.",
    category: "Guide",
    publishedAt: "2026-12-14",
    sortOrder: 4,
    body: `A handoff fails when the customer has to repeat everything.

## Decide the triggers

- The person asks for a human
- The assistant is unsure twice in a row
- The topic is urgent, sensitive or financial

## Pass the context

Send a short summary, the details already collected and the full transcript.

## Set expectations

Say who will respond and roughly when. Never promise a time your team cannot keep.`,
  },
];
