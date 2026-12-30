"use client";

import { useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Field } from "./Field";
import { Consent, FormStatus, SuccessPanel, useLeadForm } from "./useLeadForm";

const times = ["10:00 – 12:00 IST", "12:00 – 14:00 IST", "14:00 – 16:00 IST", "16:00 – 18:00 IST", "Another time (say in topic)"];
const noop = () => () => {};

export function ConsultationForm({ defaultTopic }: { defaultTopic?: string }) {
  const { state, pending, formProps, traps } = useLeadForm("consultation");
  const today = useSyncExternalStore(noop, () => new Date().toISOString().slice(0, 10), () => "");
  if (state.status === "success") return <SuccessPanel message={state.message} />;
  const v = { topic: defaultTopic, ...state.values } as Record<string, string | undefined>;
  const e = state.errors ?? {};

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      {traps}
      <Field name="name" label="Name" autoComplete="name" maxLength={100} defaultValue={v.name} error={e.name} />
      <Field name="email" label="Email" type="email" autoComplete="email" maxLength={254} defaultValue={v.email} error={e.email} />
      <Field name="company" label="Company" className="sm:col-span-2" autoComplete="organization" maxLength={120} defaultValue={v.company} error={e.company} />
      <Field name="preferredDate" label="Preferred date" type="date" min={today || undefined} defaultValue={v.preferredDate} error={e.preferredDate} />
      <Field as="select" name="preferredTime" label="Preferred time" options={times} defaultValue={v.preferredTime} error={e.preferredTime} />
      <Field as="textarea" name="topic" label="What would you like to discuss?" className="sm:col-span-2" minLength={10} maxLength={1000} defaultValue={v.topic} error={e.topic} />
      <div className="grid gap-4 sm:col-span-2">
        <Consent error={e.consent} />
        <FormStatus {...state} />
        <button type="submit" disabled={pending} className={buttonClass({ size: "lg" }, "justify-self-start")}>
          {pending ? "Sending…" : "Request this time"}
        </button>
      </div>
    </form>
  );
}
