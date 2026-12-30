import Image from "next/image";
import { Check, FileText, Mic } from "lucide-react";
import type { PreviewKind } from "@/types/content";

const Bubble = ({ mine, children }: { mine?: boolean; children: React.ReactNode }) => (
  <p className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-5 ${mine ? "self-end rounded-br-sm bg-[#1a6fa6] text-white" : "rounded-bl-sm bg-mist"}`}>
    {children}
  </p>
);

function Voice() {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5">
      <div className="mb-auto flex items-center gap-3 rounded-xl border border-line p-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-mist text-link"><Mic className="size-4" /></span>
        <span className="flex h-8 flex-1 items-center gap-[3px]">
          {Array.from({ length: 34 }, (_, i) => (
            <span
              key={i}
              className="wave-bar w-[3px] flex-1 rounded-full bg-gradient-to-t from-blue to-teal"
              style={{ height: `${25 + Math.abs(Math.sin(i * 0.7)) * 75}%`, animationDelay: `${(i % 9) * 0.11}s` }}
            />
          ))}
        </span>
      </div>
      <Bubble>Saturday morning appointment kidaikkuma?</Bubble>
      <Bubble mine>Kandippa. 10:00 or 11:30 are open. Which suits you?</Bubble>
      <Bubble>11:30, please.</Bubble>
      <p className="flex items-center gap-1.5 self-end text-[0.7rem] font-medium text-[#0f6b60]"><Check className="size-3.5" /> Draft booking saved for staff review</p>
    </div>
  );
}

function Analytics() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {["Rows", "Columns", "Missing"].map((label, i) => (
          <div key={label} className="rounded-lg border border-line p-2.5">
            <p className="text-[0.65rem] text-ink">{label}</p>
            <p className="font-display text-base font-bold">{["1,240", "9", "2%"][i]}</p>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 300 120" className="min-h-0 flex-1" preserveAspectRatio="none">
        {[20, 55, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#E4EDF3" />)}
        {[52, 70, 45, 82, 64, 96, 78].map((h, i) => (
          <rect key={i} x={10 + i * 42} y={120 - h} width="24" height={h} rx="4" fill={i === 5 ? "#2BC4B4" : "#1F7FBF"} opacity={i === 5 ? 1 : 0.35} />
        ))}
        <polyline points="22,60 64,44 106,66 148,30 190,46 232,14 274,32" fill="none" stroke="#1F7FBF" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="rounded-full border border-line px-3.5 py-2 text-xs text-ink">Ask: which month was highest?</p>
    </div>
  );
}

function Rag() {
  return (
    <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-3">
      <ul className="space-y-2">
        {["Handbook", "Leave policy", "Price list", "SOP 04"].map((name, i) => (
          <li key={name} className={`flex items-center gap-2 rounded-lg border p-2.5 text-[0.7rem] ${i === 1 ? "border-teal bg-tint" : "border-line"}`}>
            <FileText className="size-3.5 shrink-0 text-blue" />
            {name}
          </li>
        ))}
      </ul>
      <div className="flex flex-col justify-end gap-2.5">
        <Bubble mine>How much notice for planned leave?</Bubble>
        <Bubble>The sample policy asks for seven days&apos; notice.</Bubble>
        <p className="tech-label self-start rounded-md border border-line px-2 py-1 !text-[0.65rem] text-link">Source: Leave policy, 2.3</p>
      </div>
    </div>
  );
}

function Automation() {
  const steps = ["Form received", "Fields extracted", "Rules checked", "Manager approves", "System updated"];
  return (
    <ol className="flex h-full flex-col justify-between">
      {steps.map((step, i) => (
        <li key={step} className="relative flex items-center gap-3">
          {i < steps.length - 1 && <span className="absolute left-[0.9rem] top-7 h-[150%] w-px bg-gradient-to-b from-blue to-teal/30" />}
          <span className="relative z-10 flex size-7 items-center justify-center rounded-full border-2 border-blue bg-surface">
            <span className="pulse-node size-2 rounded-full bg-teal" style={{ animationDelay: `${i * 0.4}s` }} />
          </span>
          <span className="flex-1 rounded-lg border border-line px-3 py-2 text-xs font-medium">{step}</span>
        </li>
      ))}
    </ol>
  );
}

function Custom() {
  return (
    <div className="grid h-full grid-cols-[3.5rem_1fr] gap-3">
      <div className="space-y-2 rounded-lg bg-soft p-2">
        {[0, 1, 2, 3].map((i) => <span key={i} className={`block h-7 rounded-md ${i === 0 ? "bg-blue/30" : "bg-surface"}`} />)}
      </div>
      <div className="flex flex-col gap-3">
        <span className="h-6 w-1/2 rounded-md bg-navy/10" />
        <div className="grid grid-cols-2 gap-3">
          <span className="h-20 rounded-xl bg-gradient-to-br from-mist to-surface ring-1 ring-line" />
          <span className="h-20 rounded-xl bg-gradient-to-br from-tint to-surface ring-1 ring-line" />
        </div>
        <div className="flex-1 space-y-2 rounded-xl border border-line p-3">
          {[90, 75, 82, 58].map((w) => <span key={w} className="block h-2.5 rounded bg-soft" style={{ width: `${w}%` }} />)}
        </div>
      </div>
    </div>
  );
}

const views = { voice: Voice, analytics: Analytics, rag: Rag, automation: Automation, custom: Custom };

/** An uploaded screenshot when there is one, otherwise a clearly labelled illustration. */
export function ProductPreview({ kind, image, title }: { kind: PreviewKind; image?: string; title: string }) {
  const View = views[kind] ?? Custom;
  return (
    <figure>
      <div className="surface overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-line bg-soft px-4 py-3">
          {[0, 1, 2].map((i) => <span key={i} aria-hidden="true" className="size-2.5 rounded-full bg-field" />)}
          <span className="tech-label ml-2 truncate !text-[0.68rem] text-ink">{title}</span>
        </div>
        {image ? (
          <div className="relative h-72">
            <Image src={image} alt={`Screenshot of ${title}`} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 560px" />
          </div>
        ) : (
          <div aria-hidden="true" className="h-72 p-5">
            <View />
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-xs text-ink">{image ? "Product screenshot" : "Illustrative interface preview with sample data"}</figcaption>
    </figure>
  );
}
