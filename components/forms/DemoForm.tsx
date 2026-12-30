"use client";

import { buttonClass } from "@/components/ui/Button";
import { Field } from "./Field";
import { Consent, FormStatus, SuccessPanel, useLeadForm } from "./useLeadForm";

export function DemoForm({ demos, defaultDemo }: { demos: string[]; defaultDemo?: string }) {
  const { state, pending, formProps, traps } = useLeadForm("demo");
  if (state.status === "success") return <SuccessPanel message={state.message} />;
  const v = { demo: defaultDemo, ...state.values } as Record<string, string | undefined>;
  const e = state.errors ?? {};

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      {traps}
      <Field name="name" label="Name" autoComplete="name" maxLength={100} defaultValue={v.name} error={e.name} />
      <Field name="email" label="Business email" type="email" autoComplete="email" maxLength={254} defaultValue={v.email} error={e.email} />
      <Field name="company" label="Company" optional autoComplete="organization" maxLength={120} defaultValue={v.company} />
      <Field as="select" name="demo" label="Which demo?" options={demos} defaultValue={v.demo} error={e.demo} />
      <Field as="textarea" name="message" label="Anything we should prepare?" optional className="sm:col-span-2" maxLength={2000} defaultValue={v.message} />
      <div className="grid gap-4 sm:col-span-2">
        <Consent error={e.consent} />
        <FormStatus {...state} />
        <button type="submit" disabled={pending} className={buttonClass({ size: "lg" }, "justify-self-start")}>
          {pending ? "Sending…" : "Request demo"}
        </button>
      </div>
    </form>
  );
}
