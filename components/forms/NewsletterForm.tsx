"use client";

import { buttonClass } from "@/components/ui/Button";
import { Consent, FormStatus, useLeadForm } from "./useLeadForm";

export function NewsletterForm() {
  const { state, pending, formProps, traps } = useLeadForm("newsletter");

  if (state.status === "success") {
    return <p role="status" className="font-semibold">{state.message}</p>;
  }

  return (
    <form {...formProps} className="relative grid gap-3">
      {traps}
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          defaultValue={state.values?.email}
          aria-invalid={state.errors?.email ? true : undefined}
          className="field"
        />
        <button type="submit" disabled={pending} className={buttonClass({}, "shrink-0")}>
          {pending ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <Consent error={state.errors?.consent} label="Email me occasional updates. I can unsubscribe at any time." />
      {state.errors?.email && <p className="text-sm text-[#b23c0c]">{state.errors.email}</p>}
      <FormStatus {...state} />
    </form>
  );
}
