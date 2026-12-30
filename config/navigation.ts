export interface NavLink {
  label: string;
  href: string;
  hint: string;
}

export interface NavGroup {
  label: string;
  href: string;
  intro: string;
  links: NavLink[];
  feature?: { title: string; text: string; href: string; cta: string };
}

export const navigation: NavGroup[] = [
  {
    label: "Products",
    href: "/products",
    intro: "Each product is labelled with its real status.",
    links: [
      { label: "All Products", href: "/products", hint: "The full line-up" },
      { label: "AI Voice Agent", href: "/products/voice-whatsapp-agent#voice", hint: "Multilingual enquiry calls" },
      { label: "AI WhatsApp Agent", href: "/products/voice-whatsapp-agent#whatsapp", hint: "Chat bookings and follow-ups" },
      { label: "AI Analytics Platform", href: "/products/ai-data-analytics", hint: "Ask questions of your data" },
      { label: "Custom AI Products", href: "/products/custom-ai-applications", hint: "Built around your process" },
    ],
    feature: { title: "Compare products", text: "See status, features and fit side by side.", href: "/products/compare", cta: "Open comparison" },
  },
  {
    label: "Solutions",
    href: "/solutions",
    intro: "Capabilities we combine to solve a specific problem.",
    links: [
      { label: "AI Automation", href: "/solutions/ai-automation", hint: "Workflows with human approval" },
      { label: "AI Agents", href: "/solutions/ai-agents", hint: "Task-completing assistants" },
      { label: "AI Chatbots", href: "/solutions/ai-chatbots", hint: "Web and messaging support" },
      { label: "RAG & Knowledge Systems", href: "/solutions/rag-systems", hint: "Cited answers from documents" },
      { label: "Data Intelligence", href: "/solutions/data-intelligence", hint: "Dashboards and analysis" },
      { label: "Custom AI/ML", href: "/solutions/custom-ai-ml", hint: "Models for your problem" },
      { label: "Digital Engineering", href: "/solutions/digital-engineering", hint: "Web apps, APIs, integration" },
    ],
    feature: { title: "AI Solution Finder", text: "Answer four questions and see what fits, with reasons.", href: "/solutions/finder", cta: "Find a solution" },
  },
  {
    label: "Industries",
    href: "/industries",
    intro: "Use cases shaped by how each sector works.",
    links: [
      { label: "Healthcare", href: "/industries/healthcare", hint: "Bookings and patient enquiries" },
      { label: "Finance & Banking", href: "/industries/finance", hint: "Documents and support" },
      { label: "Retail & E-commerce", href: "/industries/retail", hint: "Orders and inventory" },
      { label: "Manufacturing", href: "/industries/manufacturing", hint: "Production insight" },
      { label: "Education", href: "/industries/education", hint: "Admissions and learners" },
      { label: "Real Estate", href: "/industries/real-estate", hint: "Leads and site visits" },
      { label: "Logistics & Transportation", href: "/industries/logistics", hint: "Tracking and paperwork" },
      { label: "Travel & Hospitality", href: "/industries/travel-hospitality", hint: "Guests and reservations" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    intro: "Who we are and how we work.",
    links: [
      { label: "About Us", href: "/company", hint: "Vision and mission" },
      { label: "Our Approach", href: "/company/approach", hint: "Six stages" },
      { label: "Our Technology", href: "/company/technology", hint: "What we build with" },
      { label: "Careers", href: "/company/careers", hint: "Working with us" },
      { label: "Contact", href: "/contact", hint: "Start a conversation" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    intro: "Plain-language material on practical AI.",
    links: [
      { label: "Blog & Insights", href: "/resources/blog", hint: "Notes on building with AI" },
      { label: "Case Studies", href: "/resources/case-studies", hint: "How projects are approached" },
      { label: "AI Guides", href: "/resources/guides", hint: "Checklists and how-tos" },
      { label: "FAQs", href: "/resources/faqs", hint: "Searchable answers" },
      { label: "AI Glossary", href: "/resources/glossary", hint: "Plain-English terms" },
      { label: "Documentation", href: "/resources/documentation", hint: "Integration overview" },
    ],
    feature: { title: "Project estimator", text: "Describe your idea and request a scoped estimate.", href: "/project-estimator", cta: "Describe your project" },
  },
];
