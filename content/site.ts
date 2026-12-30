import type { SiteSettings } from "@/types/content";

export const brand = {
  name: "Genzbrook AI",
  tagline: "Flowing Intelligence.",
  descriptor: "AI Solutions & Automation",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://genzbrookai.vercel.app").replace(/\/$/, ""),
  description:
    "Genzbrook AI designs and develops intelligent AI systems, automation experiences and digital solutions for businesses in India and internationally.",
};

export const defaultSettings: SiteSettings = {
  heroHeadline: "Building Intelligent Solutions for a Smarter Future.",
  heroText:
    "We design and develop intelligent AI systems, automation experiences and digital solutions that help businesses innovate, operate smarter and grow.",
  whoWeAre:
    "Genzbrook AI is an emerging AI technology company serving businesses in India and internationally. We work closely with the people who will use what we build.",
  whatWeBuild:
    "AI agents for voice and messaging, knowledge assistants, data intelligence tools, workflow automation and the web applications that bring them together.",
  vision: "A world where useful intelligence flows into everyday work, for businesses of every size.",
  mission: "To build practical, trustworthy AI that solves a real problem and keeps people in control.",
  approach:
    "Start with the problem, prototype the riskiest part early, measure honestly and improve after launch.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "genzbrookai@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 6383415246",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "916383415246",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/genzbrook-ai",
};

export const capabilities = [
  "AI & Machine Learning",
  "Generative AI",
  "AI Agents",
  "RAG Systems",
  "Voice AI",
  "WhatsApp Automation",
  "Workflow Automation",
  "Data Analytics",
  "Python Development",
  "Web Application Development",
  "API Integration",
  "Custom AI Solutions",
] as const;

export const processStages = [
  { title: "Discover", text: "Understand your business, users and the problem worth solving.", outputs: ["Problem statement", "Stakeholders and users", "What success looks like"] },
  { title: "Analyze", text: "Review processes, data, systems and risks.", outputs: ["Process map", "Data and system inventory", "Risk and privacy notes"] },
  { title: "Strategize", text: "Agree scope, success measures and a phased plan.", outputs: ["Prioritised use cases", "Measures and baseline", "Phased roadmap"] },
  { title: "Design & Develop", text: "Prototype early, then build in reviewable increments.", outputs: ["Clickable prototype", "Regular working demos", "Tests and documentation"] },
  { title: "Deploy", text: "Release with monitoring, access control and a rollback path.", outputs: ["Production environment", "Access and audit logging", "Handover and training"] },
  { title: "Optimize & Support", text: "Learn from real use and keep improving.", outputs: ["Quality review", "Usage and error analysis", "Planned improvements"] },
];

export const differentiators = [
  { title: "Business-focused AI development", text: "Work begins with the outcome you need, not the model we like." },
  { title: "Custom-built solutions", text: "Designed around your process, language and data." },
  { title: "Scalable architecture", text: "Modular services that can grow with usage." },
  { title: "Modern technologies", text: "Current, well-supported tools chosen for maintainability." },
  { title: "Practical automation", text: "Automate the dependable path and keep people for judgement calls." },
  { title: "Security-conscious development", text: "Least privilege, validation and logging from the first sprint." },
  { title: "Customer-focused delivery", text: "Regular demos, plain-language updates and documentation." },
];

export const demos = [
  { slug: "chatbot", title: "AI Chatbot", envKey: "NEXT_PUBLIC_DEMO_CHATBOT_URL", url: process.env.NEXT_PUBLIC_DEMO_CHATBOT_URL, text: "A website assistant that answers from approved content.", sample: ["What services do you offer?", "We build AI agents, knowledge assistants, analytics and automation. What are you trying to improve?"] },
  { slug: "voice-agent", title: "AI Voice Agent", envKey: "NEXT_PUBLIC_DEMO_VOICE_AGENT_URL", url: process.env.NEXT_PUBLIC_DEMO_VOICE_AGENT_URL, text: "A multilingual receptionist for appointment enquiries.", sample: ["Saturday morning appointment kidaikkuma?", "Kandippa. Saturday 10:00 and 11:30 free-ah irukku. Which time?"] },
  { slug: "whatsapp-agent", title: "WhatsApp Agent", envKey: "NEXT_PUBLIC_DEMO_WHATSAPP_URL", url: process.env.NEXT_PUBLIC_DEMO_WHATSAPP_URL, text: "Enquiry handling and follow-ups in chat.", sample: ["Can I move my visit to Friday?", "Yes. Friday 5 pm is open. Shall I confirm it?"] },
  { slug: "analytics-dashboard", title: "AI Analytics Dashboard", envKey: "NEXT_PUBLIC_DEMO_ANALYTICS_URL", url: process.env.NEXT_PUBLIC_DEMO_ANALYTICS_URL, text: "Upload data, view charts and ask questions.", sample: ["Which month had the most enquiries?", "In the sample file, October. Chart and source rows are shown alongside."] },
  { slug: "rag-assistant", title: "RAG Knowledge Assistant", envKey: "NEXT_PUBLIC_DEMO_RAG_URL", url: process.env.NEXT_PUBLIC_DEMO_RAG_URL, text: "Cited answers from a document collection.", sample: ["How many casual leave days are there?", "The sample handbook states 12 per year (Handbook, section 3.1)."] },
] as const;

export const liveDemoUrl = (slug?: string) => demos.find((d) => d.slug === slug)?.url;
