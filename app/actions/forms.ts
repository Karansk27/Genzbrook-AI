"use server";

import { defaultSettings } from "@/content/site";
import { isEmailConfigured, sendNotification } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";
import { createServiceClient } from "@/lib/supabase/service";
import { fieldErrors, formSchemas, type FormKind } from "@/lib/validation/forms";
import type { FormState } from "@/lib/validation/state";

const subjects: Record<FormKind, string> = {
  project: "New project enquiry",
  consultation: "New consultation request",
  demo: "New demo request",
  newsletter: "New newsletter subscriber",
};

const success: Record<FormKind, string> = {
  project: "Thank you. Your enquiry has been received and we will reply by email.",
  consultation: "Request received. We will confirm a time by email. It is not booked until you hear from us.",
  demo: "Demo request received. We will reply by email.",
  newsletter: "You are on the list.",
};

export async function submitForm(kind: FormKind, _previous: FormState, formData: FormData): Promise<FormState> {
  // Server actions are public endpoints: never trust the arguments.
  if (!Object.hasOwn(formSchemas, kind)) return { status: "error", message: "Unknown form." };

  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$")) values[key] = value.slice(0, 5000);
  }
  const fail = (message: string, errors?: Record<string, string>): FormState => ({ status: "error", message, errors, values });

  const startedAt = Number(values.startedAt);
  if (values.company_url_confirm || (startedAt && Date.now() - startedAt < 2500)) {
    return fail("That was sent unusually fast and looked automated. Wait a moment and try again.");
  }

  const parsed = formSchemas[kind].safeParse(values);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));

  if (!(await allowRequest(await clientKey(kind)))) {
    return fail("Too many attempts. Please wait a few minutes and try again.");
  }

  const db = createServiceClient();
  if (!db && !isEmailConfigured) {
    return { status: "handoff", values, message: `Almost done: press Send in the email window that opens. If nothing opens, email us at ${defaultSettings.email}.` };
  }

  const data = parsed.data as Record<string, string>;
  const consentAt = new Date().toISOString();
  let stored = false;

  if (db) {
    let error: { message: string; code?: string } | null = null;
    if (kind === "project") {
      const source = values.source === "estimate" || values.source === "industry" ? values.source : "project";
      ({ error } = await db.from("enquiries").insert({
        kind: source, name: data.name, email: data.email, company: data.company, industry: data.industry,
        service: data.service, message: data.message, budget: data.budget || null, timeline: data.timeline || null,
        consent_at: consentAt,
      }));
    } else if (kind === "consultation") {
      ({ error } = await db.from("consultation_requests").insert({
        name: data.name, email: data.email, company: data.company, preferred_date: data.preferredDate,
        preferred_time: data.preferredTime, topic: data.topic, consent_at: consentAt,
      }));
    } else if (kind === "demo") {
      ({ error } = await db.from("demo_requests").insert({
        name: data.name, email: data.email, company: data.company || null, demo: data.demo,
        message: data.message || null, consent_at: consentAt,
      }));
    } else {
      ({ error } = await db
        .from("newsletter_subscribers")
        .upsert({ email: data.email, status: "subscribed", consent_at: consentAt }, { onConflict: "email" }));
    }
    if (error) console.error(`Saving ${kind} submission failed:`, error.message);
    stored = !error;
  }

  const { consent: _consent, ...summary } = data;
  const emailed = await sendNotification(subjects[kind], summary, data.email);

  if (!stored && !emailed) return fail("Something went wrong on our side and your message was not saved. Please try again.");
  return { status: "success", message: success[kind] };
}
