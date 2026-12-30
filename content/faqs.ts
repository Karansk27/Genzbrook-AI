import type { Faq } from "@/types/content";

const faq = (sortOrder: number, category: string, slug: string, title: string, summary: string): Faq => ({
  sortOrder,
  category,
  slug,
  title,
  summary,
});

export const faqs: Faq[] = [
  faq(1, "Working with us", "what-does-genzbrook-do", "What does Genzbrook AI do?", "We design and build AI systems, automation and digital products: agents, chatbots, knowledge assistants, analytics and the web software around them."),
  faq(2, "Working with us", "where-are-you", "Do you work with businesses outside India?", "Yes. We aim to serve businesses in India and internationally, working remotely with scheduled calls."),
  faq(3, "Working with us", "how-to-start", "How do we start?", "Book a consultation or send a project enquiry. The first step is a discovery conversation about the problem, not a sales pitch."),
  faq(4, "Working with us", "how-much", "How much does a project cost?", "It depends on scope, data, integrations and risk. We give an estimate only after reviewing your requirements."),
  faq(5, "Working with us", "how-long", "How long does a project take?", "A narrow prototype is usually much faster than a production system. We agree milestones after discovery instead of quoting a generic timeline."),
  faq(6, "Products", "are-products-available", "Are your products available now?", "Each product page shows its real status: Available, Beta, Coming Soon or Concept. Anything not marked Available or Beta cannot be purchased yet."),
  faq(7, "Products", "try-demo", "Can I try a demo?", "The Demo Lab shows which demonstrations are connected. Those without a live backend are clearly labelled."),
  faq(8, "Products", "languages", "Which languages can your agents handle?", "The receptionist is being designed for Tamil, English, Hindi, Telugu and Tanglish. Language quality is tested per project before launch."),
  faq(9, "Data & security", "data-use", "What happens to our data?", "We agree what is processed, where it is stored, who can access it and when it is deleted before any build starts."),
  faq(10, "Data & security", "training", "Is our data used to train public models?", "That depends on the model provider and plan. We choose providers to match your requirements and tell you their data terms before using them."),
  faq(11, "Data & security", "accuracy", "Can AI make mistakes?", "Yes. That is why we design for review, show sources where possible, test with realistic cases and give people a way to take over."),
  faq(12, "Data & security", "regulated", "Do you handle regulated industries?", "We plan privacy, access control, logging and human oversight from the start. Compliance requirements are confirmed with your legal and compliance owners."),
  faq(13, "Technical", "integrations", "Can you connect to our existing tools?", "Usually, if the tool has an API, webhook or export. We check this during analysis."),
  faq(14, "Technical", "stack", "Which technologies do you use?", "Mainly Python, TypeScript, Next.js, PostgreSQL and a choice of hosted or open models. The stack follows the problem."),
  faq(15, "Technical", "ownership", "Who owns the code?", "Ownership and licensing are set out in the project agreement before work begins."),
  faq(16, "Technical", "support", "Do you support the system after launch?", "Optimisation and support is the sixth stage of our process. The level of support is agreed per project."),
];
