/**
 * Illustrative "before" steps for each solution. The "after" path comes from the solution's own workflow,
 * so only the manual side is written here. Keep these generic: they are not client results.
 */
export const beforeFlows: Record<string, string[]> = {
  "ai-automation": ["Staff copy details from one system into another", "Checks are done by hand, one record at a time", "Approvals wait in email threads", "Status updates are chased by phone"],
  "ai-agents": ["Calls and messages wait for a free person", "Answers depend on who is on shift", "Follow-ups are remembered only if someone writes them down"],
  "ai-chatbots": ["Visitors wait for office hours", "The same questions are answered again and again", "Leads are copied out of chat windows by hand"],
  "rag-systems": ["Staff search folders and PDFs for the right page", "Two people give two different answers", "Policy changes take weeks to reach everyone"],
  "data-intelligence": ["Reports are rebuilt from spreadsheets each month", "Numbers arrive after the decision has been made", "Every new question needs an analyst"],
  "digital-engineering": ["Work runs across tools that do not talk to each other", "Data is typed again between screens", "Every change waits for a manual release"],
  "custom-ai-ml": ["Expert judgement is applied case by case", "Patterns in past cases stay hidden", "Scoring differs from one reviewer to the next"],
};
