"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { ProjectForm } from "./ProjectForm";

const types = ["AI assistant or chatbot", "Voice or WhatsApp agent", "Data and analytics", "Workflow automation", "Web application", "Custom model"];
const needs = ["User accounts and roles", "Connect to existing tools", "Multiple languages", "Handles personal or sensitive data", "Admin dashboard", "Mobile-friendly interface", "Voice input or output", "Document processing"];

/** Describes scope without ever producing a price. */
export function ProjectEstimator({ industries, services }: { industries: string[]; services: string[] }) {
  const [type, setType] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [stage, setStage] = useState("Just an idea");
  const [step, setStep] = useState<1 | 2>(1);

  const complexity = picked.length + (type === "Custom model" || type === "Voice or WhatsApp agent" ? 2 : 0);
  const shape = complexity <= 2 ? "Focused" : complexity <= 5 ? "Moderate" : "Extensive";
  const summary = `Project type: ${type}\nStarting point: ${stage}\nNeeds: ${picked.join(", ") || "none selected"}\n\nIn my own words: `;

  if (step === 2) {
    return (
      <div className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
        <aside className="h-fit rounded-3xl bg-mist/70 p-7">
          <p className="text-sm font-semibold">Indicative scope</p>
          <p className="mt-1 font-display text-3xl font-extrabold">{shape}</p>
          <p className="mt-3 text-sm leading-6 text-ink">
            This describes how many moving parts you selected. It is not a price or a timeline. We estimate only after reviewing your requirements.
          </p>
          <button type="button" onClick={() => setStep(1)} className="mt-5 text-sm font-semibold text-link underline">Change my answers</button>
        </aside>
        <div className="surface p-6 md:p-10">
          <h2 className="mb-6 text-2xl font-bold">Request your estimate</h2>
          <ProjectForm source="estimate" industries={industries} services={services} defaults={{ message: summary }} submitLabel="Request estimate" />
        </div>
      </div>
    );
  }

  const chip = (on: boolean) =>
    cn("cursor-pointer rounded-full border px-4 py-2 text-sm font-medium has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue", on ? "border-blue bg-[#1a6fa6] text-white" : "border-line hover:bg-mist");

  return (
    <form
      className="surface mx-auto max-w-3xl space-y-8 p-6 md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        if (type) setStep(2);
      }}
    >
      <fieldset>
        <legend className="font-display text-lg font-bold">What are you building?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {types.map((t) => (
            <label key={t} className={chip(type === t)}>
              <input type="radio" name="type" className="sr-only" required checked={type === t} onChange={() => setType(t)} />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="font-display text-lg font-bold">What does it need? (choose any)</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {needs.map((n) => (
            <label key={n} className={chip(picked.includes(n))}>
              <input type="checkbox" className="sr-only" checked={picked.includes(n)} onChange={() => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]))} />
              {n}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="stage" className="font-display text-lg font-bold">Where are you now?</label>
        <select id="stage" value={stage} onChange={(e) => setStage(e.target.value)} className="field mt-3">
          {["Just an idea", "Process is documented", "We have a prototype", "Replacing an existing system"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <button type="submit" className={buttonClass({ size: "lg" })}>Continue</button>
    </form>
  );
}
