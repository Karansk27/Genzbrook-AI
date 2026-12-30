"use client";

import { buttonClass } from "@/components/ui/Button";
import { Field } from "./Field";
import { Consent, FormStatus, SuccessPanel, useLeadForm } from "./useLeadForm";

export const budgetRanges = ["Not sure yet", "Under ₹1 lakh", "₹1–5 lakh", "₹5–15 lakh", "Above ₹15 lakh", "I'd rather discuss"];
export const timelines = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Just exploring"];

export function ProjectForm({
  industries,
  services,
  source = "project",
  defaults = {},
  submitLabel = "Send enquiry",
}: {
  industries: string[];
  services: string[];
  source?: "project" | "estimate" | "industry";
  defaults?: { industry?: string; service?: string; message?: string };
  submitLabel?: string;
}) {
  const { state, pending, formProps, traps } = useLeadForm("project");
  if (state.status === "success") return <SuccessPanel message={state.message} />;
  const v: Record<string, string | undefined> = { ...defaults, ...state.values };
  const e = state.errors ?? {};

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      {traps}
      <input type="hidden" name="source" value={source} />
      <Field name="name" label="Name" autoComplete="name" maxLength={100} defaultValue={v.name} error={e.name} />
      <Field name="email" label="Business email" type="email" autoComplete="email" maxLength={254} defaultValue={v.email} error={e.email} />
      <Field name="company" label="Company" autoComplete="organization" maxLength={120} defaultValue={v.company} error={e.company} />
      <Field as="select" name="industry" label="Industry" options={[...industries, "Other"]} defaultValue={v.industry} error={e.industry} />
      <Field as="select" name="service" label="Required service" className="sm:col-span-2" options={[...services, "Not sure yet"]} defaultValue={v.service} error={e.service} />
      <Field as="textarea" name="message" label="Project description" className="sm:col-span-2" minLength={20} maxLength={4000} defaultValue={v.message} error={e.message} />
      <Field as="select" name="budget" label="Budget range" optional options={budgetRanges} defaultValue={v.budget} />
      <Field as="select" name="timeline" label="Timeline" optional options={timelines} defaultValue={v.timeline} />
      <div className="grid gap-4 sm:col-span-2">
        <Consent error={e.consent} />
        <FormStatus {...state} />
        <button type="submit" disabled={pending} className={buttonClass({ size: "lg" }, "justify-self-start")}>
          {pending ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
