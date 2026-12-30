import { z } from "zod";

const text = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, min <= 1 ? `${label} is required.` : `${label} needs at least ${min} characters.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email("Enter a valid email address."));

const consent = z.literal("on", { error: "Please tick the box so we can reply to you." });

const person = { name: text(2, 100, "Name"), email, consent };

export const todayIso = () => new Date().toISOString().slice(0, 10);

export const formSchemas = {
  project: z.object({
    ...person,
    company: text(2, 120, "Company"),
    industry: text(1, 60, "Industry"),
    service: text(1, 80, "Required service"),
    message: text(20, 4000, "Project description"),
    budget: optionalText(60),
    timeline: optionalText(60),
  }),
  consultation: z.object({
    ...person,
    company: text(2, 120, "Company"),
    preferredDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
      .refine((d) => !Number.isNaN(Date.parse(d)) && d >= todayIso(), "Choose today or a later date."),
    preferredTime: text(1, 40, "Preferred time"),
    topic: text(10, 1000, "Discussion topic"),
  }),
  demo: z.object({
    ...person,
    company: optionalText(120),
    demo: text(1, 80, "Demo"),
    message: optionalText(2000),
  }),
  newsletter: z.object({ email, consent }),
};

export type FormKind = keyof typeof formSchemas;

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
