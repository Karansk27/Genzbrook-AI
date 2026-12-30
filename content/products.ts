import type { Product } from "@/types/content";

// Availability is deliberately conservative. Change it only when the product really is at that stage.
export const products: Product[] = [
  {
    slug: "voice-whatsapp-agent",
    title: "AI Voice & WhatsApp Agent Platform",
    summary: "A multilingual AI receptionist that answers enquiries, books appointments and hands over to your team.",
    description:
      "An agent platform for small and growing businesses that receive the same questions all day. It is being designed to understand callers and chat messages, answer from your approved information, capture bookings and pass anything sensitive to a person. The first focus is a receptionist for clinics and dental practices.",
    availability: "Coming Soon",
    sortOrder: 1,
    preview: "voice",
    demoSlug: "voice-agent",
    modules: [
      { id: "voice", title: "AI Voice Agent", text: "Answers spoken enquiries, confirms details back to the caller and records the outcome for your staff." },
      { id: "whatsapp", title: "AI WhatsApp Agent", text: "Handles text enquiries, sends confirmations and follow-ups through the official WhatsApp Business Platform once your account is approved." },
    ],
    features: [
      "Designed for multilingual conversations, including Tamil, English, Hindi, Telugu and Tanglish",
      "Appointment capture and confirmation flow",
      "Answers limited to the information you approve",
      "Human handoff with a conversation summary",
      "Enquiry log for follow-up",
    ],
    benefits: [
      "Fewer missed enquiries outside staffed hours",
      "Front-desk staff spend less time repeating basic answers",
      "Every enquiry is written down in one place",
    ],
    useCases: ["Appointment booking", "Opening hours and service questions", "Follow-up reminders", "Lead capture"],
    capabilities: ["Speech-to-text and text-to-speech", "Large language model orchestration", "Calendar and CRM integration through APIs"],
    industries: ["healthcare", "real-estate", "travel-hospitality", "education", "retail"],
  },
  {
    slug: "ai-data-analytics",
    title: "AI Data Analytics Platform",
    summary: "Upload a spreadsheet, get charts, then ask questions about your data in plain language.",
    description:
      "A workspace for teams that keep their numbers in Excel and CSV files. It cleans and profiles an uploaded file, highlights insights, builds a dashboard and answers questions in plain English. You can export the cleaned data, your chat history and an HTML report.",
    availability: "Available",
    sortOrder: 2,
    preview: "analytics",
    demoSlug: "analytics-dashboard",
    modules: [],
    features: ["CSV and Excel upload with data cleaning", "Data preview and column health", "Smart insights and AI executive summary", "Automatic dashboard with filters and custom charts", "Explore by group, measure and calculation", "Plain-English questions about your data", "Export of cleaned CSV, chat history and HTML report"],
    benefits: [
      "Faster first look at a new dataset",
      "Less manual chart building",
      "Answers you can trace back to rows and columns",
    ],
    useCases: ["Sales review", "Operational reporting", "Enquiry and booking analysis"],
    capabilities: ["Python data processing", "Interactive visualisation", "Retrieval-augmented question answering"],
    industries: ["retail", "manufacturing", "finance", "logistics", "education"],
  },
  {
    slug: "rag-knowledge-assistant",
    title: "RAG & Knowledge Assistant",
    summary: "An assistant that answers from your documents and shows where each answer came from.",
    description:
      "A concept for teams whose knowledge sits in PDFs, policies and manuals. The assistant retrieves the relevant passages first, answers from them, cites the source and says so when the documents do not cover the question.",
    availability: "Concept",
    sortOrder: 3,
    preview: "rag",
    demoSlug: "rag-assistant",
    modules: [],
    features: ["Document ingestion", "Cited answers", "Role-based access to collections", "Feedback on answer quality"],
    benefits: ["Less time searching shared drives", "Consistent answers for staff and customers", "Visible sources make review easy"],
    useCases: ["Policy lookup", "Product and service documentation", "Onboarding questions"],
    capabilities: ["Embeddings and vector search", "Chunking and re-ranking", "Evaluation sets for accuracy"],
    industries: ["finance", "education", "healthcare", "manufacturing"],
  },
  {
    slug: "business-automation",
    title: "Business Automation Solutions",
    summary: "Connected workflows that move data between your tools and ask a person when judgement is needed.",
    description:
      "A concept set of reusable automation building blocks: triggers, document extraction, approvals, notifications and logging, assembled around the tools you already use.",
    availability: "Concept",
    sortOrder: 4,
    preview: "automation",
    modules: [],
    features: ["Event triggers", "Document field extraction", "Approval steps", "Activity log and retries"],
    benefits: ["Less copying between systems", "Fewer dropped follow-ups", "A clear record of what happened"],
    useCases: ["Lead follow-up", "Invoice and form processing", "Internal requests"],
    capabilities: ["API integration", "Queue-based processing", "Monitoring and alerts"],
    industries: ["retail", "logistics", "manufacturing", "real-estate", "finance"],
  },
  {
    slug: "custom-ai-applications",
    title: "Custom AI Applications",
    summary: "An engagement to design and build an AI application around your specific process.",
    description:
      "When an off-the-shelf tool does not fit, we scope the problem with you, prototype the riskiest part first and build the application around your data, users and constraints.",
    availability: "Available",
    sortOrder: 5,
    preview: "custom",
    modules: [],
    features: ["Discovery workshop", "Prototype before full build", "Web application and API development", "Handover documentation"],
    benefits: ["Fits your process instead of the reverse", "Early evidence before larger spend", "Source code and documentation you can maintain"],
    useCases: ["Internal tools", "Customer portals with AI features", "Model-backed APIs"],
    capabilities: ["Python", "TypeScript and Next.js", "Machine learning and generative AI"],
    industries: ["healthcare", "finance", "retail", "manufacturing", "education", "real-estate", "logistics", "travel-hospitality"],
  },
];

/** Keyed by slug so it also applies to products loaded from Supabase. */
export const productMedia: Record<string, { video: string; poster: string; faqs: [string, string][] }> = {
  "ai-data-analytics": {
    video: "/videos/analytics-demo.mp4",
    poster: "/videos/analytics-demo.jpg",
    faqs: [
      ["What is the Genzbrook AI Data Analytics Platform?", "A tool that turns CSV and Excel files into insights, dashboards and answers to questions asked in plain English."],
      ["Who is it for?", "Teams that keep their numbers in spreadsheets and want a faster first look at the data."],
      ["What problem does it solve?", "Finding answers in spreadsheets by hand takes time. The platform cleans the file and builds the first charts for you."],
      ["Can I export the results?", "Yes. You can download the cleaned CSV, your chat history and an HTML report."],
    ],
  },
};
