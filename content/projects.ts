import type { CaseStudy, Project } from "@/types/content";

// These are internal demonstrations, not client work. No outcomes are claimed.
export const projects: Project[] = [
  {
    slug: "multilingual-clinic-receptionist",
    title: "Multilingual clinic receptionist",
    summary: "A voice and chat receptionist for small clinics, starting with dental practices.",
    kind: "Internal demonstration",
    stage: "In development",
    industry: "healthcare",
    sortOrder: 1,
    preview: "voice",
    problem: "Small clinics lose enquiries when one person has to answer the phone and manage the desk at the same time, often across several languages.",
    solution: "An assistant that understands the enquiry, answers from clinic-approved information, captures appointment details and escalates anything urgent.",
    details: "The first version is deliberately narrow: opening hours, services and appointment capture. Multilingual handling (Tamil, English, Hindi, Telugu and Tanglish) is the main thing being tested.",
    stack: ["Python", "Gradio", "Hosted open LLMs", "Speech-to-text and text-to-speech", "Hugging Face Spaces"],
  },
  {
    slug: "ai-intelligence-dashboard",
    title: "AI intelligence dashboard",
    summary: "Spreadsheet in, charts and plain-language answers out.",
    kind: "Internal demonstration",
    stage: "In development",
    industry: "retail",
    sortOrder: 2,
    preview: "analytics",
    problem: "Many teams have data in Excel but no easy way to explore it without building every chart by hand.",
    solution: "A web app that imports Excel or CSV files, generates charts and answers questions about the data using retrieval over the file.",
    details: "Current work covers file import, automatic chart generation and question answering with free-tier hosted models.",
    stack: ["Python", "Gradio", "pandas", "Plotly", "Hosted open LLMs and embeddings"],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "designing-a-clinic-receptionist",
    title: "Designing a clinic receptionist that knows its limits",
    summary: "How we are scoping an internal demonstration for multilingual appointment handling.",
    project: "multilingual-clinic-receptionist",
    sortOrder: 1,
    context: "This is an internal demonstration, not a client engagement. No real patient data is used.",
    challenge: "A receptionist assistant is only useful if it handles mixed-language speech and never drifts into medical advice.",
    approach: [
      "Limit the first version to administrative tasks",
      "Keep clinic facts in an editable knowledge file rather than in the prompt",
      "Write escalation rules for urgent symptoms before writing friendly replies",
      "Test with scripted conversations in each supported language",
    ],
    solution: "A conversation layer that classifies intent, retrieves approved facts, fills a booking form step by step and hands over with a summary.",
    results: "Not yet measured. Accuracy and completion figures will be published only after structured testing.",
  },
];
