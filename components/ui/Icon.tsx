import {
  Bot, Boxes, BrainCircuit, ChartNoAxesCombined, Code2, Database, FileSearch, MessageCircle, MessagesSquare,
  Mic, Plug, ShieldCheck, Sparkles, Terminal, Workflow, Wrench, type LucideIcon,
} from "lucide-react";

export const capabilityIcons: Record<string, LucideIcon> = {
  "AI & Machine Learning": BrainCircuit,
  "Generative AI": Sparkles,
  "AI Agents": Bot,
  "RAG Systems": FileSearch,
  "Voice AI": Mic,
  "WhatsApp Automation": MessageCircle,
  "Workflow Automation": Workflow,
  "Data Analytics": ChartNoAxesCombined,
  "Python Development": Terminal,
  "Web Application Development": Code2,
  "API Integration": Plug,
  "Custom AI Solutions": Boxes,
};

export const solutionIcons: Record<string, LucideIcon> = {
  "ai-automation": Workflow,
  "ai-agents": Bot,
  "ai-chatbots": MessagesSquare,
  "rag-systems": FileSearch,
  "data-intelligence": Database,
  "digital-engineering": Wrench,
  "custom-ai-ml": BrainCircuit,
};

export const FallbackIcon = ShieldCheck;
