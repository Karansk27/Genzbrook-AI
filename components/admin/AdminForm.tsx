"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/Button";
import { emptyAdminState, type AdminState } from "@/lib/admin/state";

export interface AdminField {
  name: string;
  label: string;
  type: "text" | "textarea" | "longtext" | "lines" | "records" | "select" | "multi" | "image" | "url" | "date" | "number" | "password" | "email";
  help?: string;
  choices?: { value: string; label: string }[];
  columns?: readonly string[];
  required?: boolean;
}

export interface AdminSection {
  title?: string;
  fields: AdminField[];
}

export function AdminForm({
  action,
  sections,
  initial = {},
  submitLabel,
  cancelHref,
}: {
  action: (state: AdminState, data: FormData) => Promise<AdminState>;
  sections: AdminSection[];
  initial?: Record<string, string | string[]>;
  submitLabel: string;
  cancelHref?: string;
}) {
  const [state, dispatch, pending] = useActionState(action, emptyAdminState);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    form.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [state]);

  return (
    <form
      ref={form}
      action={dispatch}
      // A transition stops React clearing the form after submit.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => dispatch(data));
      }}
      className="grid gap-6"
    >
      {sections.map((section, i) => (
        <fieldset key={section.title ?? i} className="surface grid gap-5 p-5 sm:p-7">
          {section.title && <legend className="float-left mb-1 font-display text-lg font-bold">{section.title}</legend>}
          <div className="clear-both grid gap-5">
            {section.fields.map((field) => (
              <Control key={field.name} field={field} value={state.values?.[field.name] ?? initial[field.name]} error={state.errors?.[field.name]} />
            ))}
          </div>
        </fieldset>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={buttonClass()}>
          {pending ? "Working…" : submitLabel}
        </button>
        {cancelHref && (
          <Link href={cancelHref} className={buttonClass({ variant: "secondary" })}>
            Cancel
          </Link>
        )}
        <p role="status" aria-live="polite" className={state.ok ? "text-sm font-medium text-[#0f6f62]" : "text-sm font-medium text-[#b23c0c]"}>
          {state.message}
        </p>
      </div>
    </form>
  );
}

function Control({ field, value, error }: { field: AdminField; value?: string | string[]; error?: string }) {
  const id = `a-${field.name}`;
  const text = Array.isArray(value) ? value.join("\n") : (value ?? "");
  const described = [field.help || field.type === "records" || field.type === "lines" ? `${id}-help` : "", error ? `${id}-error` : ""]
    .filter(Boolean)
    .join(" ");
  const shared = {
    id,
    name: field.name,
    required: field.required,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": described || undefined,
    className: "field",
  };
  const hint =
    field.type === "records"
      ? `One per line, parts separated by "|": ${field.columns?.join(" | ")}. ${field.help ?? ""}`
      : field.type === "lines"
        ? `One per line. ${field.help ?? ""}`
        : field.help;

  if (field.type === "multi") {
    const selected = new Set(Array.isArray(value) ? value : []);
    return (
      <fieldset aria-describedby={described || undefined}>
        <legend className="mb-2 text-sm font-semibold">{field.label}</legend>
        <div className="flex flex-wrap gap-2">
          {field.choices?.map((c) => (
            <label key={c.value} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm has-checked:border-blue has-checked:bg-mist">
              <input type="checkbox" name={field.name} value={c.value} defaultChecked={selected.has(c.value)} className="accent-[#1f7fbf]" />
              {c.label}
            </label>
          ))}
        </div>
        {error && <p id={`${id}-error`} className="mt-1 text-sm text-[#b23c0c]">{error}</p>}
      </fieldset>
    );
  }

  let control: React.ReactNode;
  if (field.type === "textarea" || field.type === "longtext" || field.type === "lines" || field.type === "records") {
    const rows = field.type === "longtext" ? 18 : field.type === "textarea" ? 4 : 6;
    control = <textarea key={text} {...shared} rows={rows} defaultValue={text} />;
  } else if (field.type === "select") {
    control = (
      <select key={text} {...shared} defaultValue={text}>
        <option value="">Choose one</option>
        {field.choices?.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>
    );
  } else {
    const type = field.type === "image" || field.type === "url" ? "text" : field.type;
    control = (
      <input key={text} {...shared} type={type} defaultValue={text} autoComplete={field.type === "password" ? "current-password" : field.type === "email" ? "username" : "off"} />
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{field.label}</label>
      {control}
      {field.type === "image" && (
        <label className="text-sm text-ink">
          Or upload a new file (PNG, JPEG, WebP or AVIF, up to 3 MB)
          <input type="file" name={`${field.name}__file`} accept="image/png,image/jpeg,image/webp,image/avif" className="mt-1 block w-full text-sm" />
        </label>
      )}
      {hint && <p id={`${id}-help`} className="text-xs leading-5 text-ink">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-sm text-[#b23c0c]">{error}</p>}
    </div>
  );
}
