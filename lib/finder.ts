import type { Solution } from "@/types/content";

export const businessTypes = ["Startup", "Small business", "Growing company", "Enterprise or institution"] as const;

export const challenges = {
  "missed-enquiries": "Missed calls or messages",
  "repetitive-work": "Repetitive manual work",
  "scattered-knowledge": "Information is hard to find",
  "no-insight": "Lots of data, little insight",
  "unique-problem": "A problem off-the-shelf tools don't fit",
  "disconnected-software": "Old or disconnected software",
} as const;

export const automations = {
  calls: "Phone conversations",
  chat: "Website and WhatsApp chat",
  documents: "Documents and approvals",
  reporting: "Reports and dashboards",
  knowledge: "Internal questions and answers",
  product: "A new digital product",
} as const;

export type ChallengeKey = keyof typeof challenges;
export type AutomationKey = keyof typeof automations;

const challengeFit: Record<ChallengeKey, string[]> = {
  "missed-enquiries": ["ai-agents", "ai-chatbots"],
  "repetitive-work": ["ai-automation", "ai-agents"],
  "scattered-knowledge": ["rag-systems", "ai-chatbots"],
  "no-insight": ["data-intelligence", "custom-ai-ml"],
  "unique-problem": ["custom-ai-ml", "digital-engineering"],
  "disconnected-software": ["digital-engineering", "ai-automation"],
};

const automationFit: Record<AutomationKey, string[]> = {
  calls: ["ai-agents"],
  chat: ["ai-chatbots", "ai-agents"],
  documents: ["ai-automation", "rag-systems"],
  reporting: ["data-intelligence"],
  knowledge: ["rag-systems"],
  product: ["digital-engineering", "custom-ai-ml"],
};

const typeFit: Record<(typeof businessTypes)[number], string[]> = {
  Startup: ["digital-engineering"],
  "Small business": ["ai-chatbots", "ai-automation"],
  "Growing company": ["ai-automation", "data-intelligence"],
  "Enterprise or institution": ["rag-systems", "custom-ai-ml"],
};

export interface FinderAnswers {
  industry: string;
  industryName: string;
  businessType: (typeof businessTypes)[number];
  challenge: ChallengeKey;
  automation: AutomationKey;
}

export interface Recommendation {
  solution: Solution;
  score: number;
  reasons: string[];
}

/** Transparent scoring: every point a solution earns comes with the reason shown to the visitor. */
export function recommend(answers: FinderAnswers, solutions: Solution[]): Recommendation[] {
  return solutions
    .map((solution) => {
      let score = 0;
      const reasons: string[] = [];
      const add = (points: number, reason: string) => {
        score += points;
        reasons.push(reason);
      };
      if (automationFit[answers.automation]?.includes(solution.slug)) {
        add(4, `Fits automating ${automations[answers.automation].toLowerCase()}`);
      }
      if (challengeFit[answers.challenge]?.includes(solution.slug)) {
        add(3, `Addresses "${challenges[answers.challenge].toLowerCase()}"`);
      }
      if (solution.industries.includes(answers.industry)) {
        add(1, `Commonly applied in ${answers.industryName}`);
      }
      if (typeFit[answers.businessType]?.includes(solution.slug)) {
        add(1, `A practical scope for: ${answers.businessType.toLowerCase()}`);
      }
      return { solution, score, reasons };
    })
    .filter((r) => r.score >= 3)
    .sort((a, b) => b.score - a.score || a.solution.sortOrder - b.solution.sortOrder)
    .slice(0, 3);
}
