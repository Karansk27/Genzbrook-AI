"use client";

import { useEffect, useState } from "react";

/** [what goes in, what we build, what comes out] for each dropdown page. */
const focus: Record<string, [string, string, string]> = {
  "ai-automation": ["Forms, emails and records", "Workflow engine", "Routine work completed"],
  "ai-agents": ["Calls and messages", "Agent with tools", "Bookings and handoffs"],
  "ai-chatbots": ["Visitor questions", "Grounded chatbot", "Clear answers"],
  "rag-systems": ["PDFs and policies", "Retrieval pipeline", "Cited answers"],
  "data-intelligence": ["Spreadsheets and databases", "Analytics engine", "Dashboards and answers"],
  "digital-engineering": ["Your process and systems", "Web app and APIs", "A tool your team uses"],
  "custom-ai-ml": ["Examples from your work", "Trained or tuned model", "Measured predictions"],
  healthcare: ["Appointment enquiries", "Front-desk assistant", "Organised bookings"],
  finance: ["Documents and queries", "Review assistant", "Traceable answers"],
  retail: ["Sales and customer chats", "Retail assistant", "Stock and demand insight"],
  manufacturing: ["Production records", "Operations analytics", "Early warnings"],
  education: ["Student questions", "Learning help desk", "Faster replies"],
  "real-estate": ["Property enquiries", "Lead assistant", "Scheduled visits"],
  logistics: ["Orders and tracking data", "Dispatch automation", "Timely updates"],
  "travel-hospitality": ["Guest requests", "Concierge assistant", "Confirmed plans"],
};

export function BuildJourney({ slug, name }: { slug: string; name: string }) {
  const [input, engine, output] = focus[slug] ?? ["Your questions and data", "Genzbrook AI product", "A useful result"];
  const steps = [
    ["Understand", `We study how your team handles ${input.toLowerCase()} today and agree what success means.`],
    ["Design", `We sketch the ${engine.toLowerCase()} as a clickable prototype, so you can react before we build.`],
    ["Build", `We develop it in small increments and show you a working demo at each review.`],
    ["Test", `We check the results against real examples, including the cases that should go to a person.`],
    ["Launch", `We release with monitoring, train your team and keep improving from real use.`],
  ];
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % 5), 3200);
    return () => clearInterval(timer);
  }, [auto]);

  return (
    <section className="section border-b border-line" aria-label="How we build it">
      <div className="shell">
        <h2 className="h-section max-w-3xl">How we build our product for {name}</h2>
        <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-soft p-5 md:p-10">
          <div className="grid items-center gap-2 md:grid-cols-[1fr_4rem_1fr_4rem_1fr]">
            {[input, engine, output].map((label, i) => (
              <div key={label} className="contents">
                {i > 0 && <span aria-hidden="true" className="bj-wire mx-auto" />}
                <div className={`rounded-2xl border bg-surface p-5 text-center font-display font-bold ${i === 1 ? "bj-core border-teal" : "border-line"}`}>{label}</div>
              </div>
            ))}
          </div>
          <ol className="mt-10 grid grid-cols-5 gap-2">
            {steps.map(([title], i) => (
              <li key={title}>
                <button type="button" aria-pressed={i === active} onClick={() => { setActive(i); setAuto(false); }} className="group w-full text-left">
                  <span className="block h-1.5 overflow-hidden rounded-full bg-line">
                    <span className={`block h-full rounded-full bg-teal transition-all duration-700 ${i <= active ? "w-full" : "w-0"}`} />
                  </span>
                  <span className={`mt-3 block text-xs font-semibold sm:text-sm ${i === active ? "text-link" : "text-ink"}`}>{title}</span>
                </button>
              </li>
            ))}
          </ol>
          <p key={active} className="bj-in lead mt-6 min-h-[5rem]">{steps[active][1]}</p>
        </div>
      </div>
    </section>
  );
}
