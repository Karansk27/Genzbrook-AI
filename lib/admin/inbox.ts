/** Submission tables shown in the admin inbox. */
export const inboxTypes = {
  enquiries: {
    table: "enquiries", label: "Contact enquiries", statuses: ["new", "in_progress", "closed", "spam"],
    fields: [["kind", "Type"], ["company", "Company"], ["industry", "Industry"], ["service", "Service"], ["budget", "Budget"], ["timeline", "Timeline"], ["message", "Message"]],
  },
  demos: {
    table: "demo_requests", label: "Demo enquiries", statuses: ["new", "in_progress", "closed", "spam"],
    fields: [["demo", "Demo"], ["company", "Company"], ["message", "Message"]],
  },
  consultations: {
    table: "consultation_requests", label: "Consultation requests", statuses: ["new", "in_progress", "closed", "spam"],
    fields: [["company", "Company"], ["preferred_date", "Preferred date"], ["preferred_time", "Preferred time"], ["topic", "Topic"]],
  },
  subscribers: {
    table: "newsletter_subscribers", label: "Newsletter subscribers", statuses: ["subscribed", "unsubscribed"],
    fields: [],
  },
} as const;

export type InboxKey = keyof typeof inboxTypes;

export const getInbox = (key: string) => (Object.hasOwn(inboxTypes, key) ? inboxTypes[key as InboxKey] : null);

export const statusLabel = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replace("_", " ");
