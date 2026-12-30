"use client";

import Link from "next/link";
import { track } from "@/components/layout/Analytics";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { submitForm } from "@/app/actions/forms";
import { defaultSettings } from "@/content/site";
import type { FormKind } from "@/lib/validation/forms";
import { initialFormState } from "@/lib/validation/state";

/** Shared behaviour: server action, spam traps and keeping what the visitor typed. */
export function useLeadForm(kind: FormKind) {
  const [state, action, pending] = useActionState(submitForm.bind(null, kind), initialFormState);
  const startedAt = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status === "error") {
      form.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  useEffect(() => {
    if (state.status === "success") track("lead_form_submit", { form: kind });
  }, [state, kind]);

  // No database or email service yet: hand the message to the visitor's own email app.
  useEffect(() => {
    if (state.status !== "handoff" || !state.values) return;
    const skip = ["startedAt", "company_url_confirm", "consent"];
    const body = Object.entries(state.values).filter(([k, v]) => v && !skip.includes(k)).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${defaultSettings.email}?subject=${encodeURIComponent(`Website ${kind} request`)}&body=${encodeURIComponent(body)}`;
  }, [state, kind]);

  return {
    state,
    pending,
    formProps: {
      ref: form,
      action,
      // Submitting through a transition stops React clearing the fields after a failed attempt.
      onSubmit: (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      },
      noValidate: false,
    },
    traps: (
      <>
        <input ref={startedAt} type="hidden" name="startedAt" />
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={`${kind}-confirm`}>Leave this empty</label>
          <input id={`${kind}-confirm`} type="text" name="company_url_confirm" tabIndex={-1} autoComplete="off" />
        </div>
      </>
    ),
  };
}

export function Consent({ error, label }: { error?: string; label?: string }) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm leading-6 text-ink">
        <input type="checkbox" name="consent" required aria-invalid={error ? true : undefined} className="mt-1 size-4 accent-[#1f7fbf]" />
        <span>
          {label ?? "I agree that Genzbrook AI may store these details and contact me about this request."}{" "}
          <Link href="/privacy" className="font-medium text-link underline">Privacy Policy</Link>
        </span>
      </label>
      {error && <p className="mt-1 text-sm text-[#b23c0c]">{error}</p>}
    </div>
  );
}

export function FormStatus({ status, message }: { status: string; message: string }) {
  return (
    <p role="status" aria-live="polite" className={status === "error" ? "text-sm font-medium text-[#b23c0c]" : "text-sm"}>
      {status === "success" ? "" : message}
    </p>
  );
}

export function SuccessPanel({ message }: { message: string }) {
  return (
    <div role="status" className="rounded-2xl border border-teal/50 bg-soft p-8">
      <p className="font-display text-lg font-bold">Sent</p>
      <p className="mt-2 text-ink">{message}</p>
    </div>
  );
}
