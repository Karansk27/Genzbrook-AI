"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useOnScreen } from "@/hooks/useInView";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

const NOTES: Record<string, string[]> = {
  "ai-automation": ["A message, form or document comes in.", "A model reads it and picks out the fields.", "Business rules test each field.", "A person decides the unusual cases.", "Your tools are updated."],
  "ai-agents": ["The agent works out what is being asked.", "It breaks the task into steps.", "It uses only the tools you allow.", "It checks with the user before acting.", "It finishes, or passes the task to a person."],
  "ai-chatbots": ["A visitor types a question.", "Matching approved content is found.", "A reply is written from that content.", "The reply is checked.", "It is sent, or a person takes over."],
  "rag-systems": ["Your documents are split and indexed.", "Someone asks a question.", "The closest passages are picked.", "An answer is written from them.", "You can see where it came from."],
  "data-intelligence": ["Data is gathered from your sources.", "Gaps and duplicates are fixed.", "A model looks for the pattern.", "Charts make it readable.", "Your team chooses what to do."],
  "digital-engineering": ["We agree what to build.", "Screens and flows are designed.", "The software is written.", "It is tested.", "It goes live."],
  "custom-ai-ml": ["We check what data you have.", "A simple method sets the bar.", "A model is trained.", "It is compared with the baseline.", "It runs, and is watched."],
};

/** Shows its children from step `from`, sliding in from (x, y). */
const At = ({ s, from, x = 0, y = 12, children }: { s: number; from: number; x?: number; y?: number; children: ReactNode }) => (
  <g style={{ opacity: s >= from ? 1 : 0, transform: s >= from ? "none" : `translate(${x}px, ${y}px)`, transition: "all .8s var(--flow-ease)" }}>{children}</g>
);
const Box = ({ x, y, w, h, on }: { x: number; y: number; w: number; h: number; on?: boolean }) => (
  <rect x={x} y={y} width={w} height={h} rx="10" className={`fill-surface ${on ? "stroke-teal" : "stroke-line"}`} strokeWidth="1.5" />
);
const T = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" className="fill-navy text-[12px] font-semibold">{children}</text>
);
const Tick = ({ x, y }: { x: number; y: number }) => <path d={`M${x - 7} ${y}l5 5 9-10`} fill="none" stroke="#2bc4b4" strokeWidth="3" strokeLinecap="round" />;
const Flow = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#2bc4b4" strokeWidth="2" className="story-flow" />;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const move = (x: number, y: number) => ({ transform: `translate(${x}px, ${y}px)`, transition: "transform .9s var(--flow-ease)" });

const SCENES: Record<string, (s: number) => ReactNode> = {
  // Conveyor line: one document travels past each station.
  "ai-automation": (s) => (
    <>
      <Flow d="M20 210H380" />
      {["Read", "Rules", "Person", "Systems"].map((l, i) => (
        <g key={l}><Box x={88 + i * 76} y={224} w={66} h={44} on={s === i + 1} /><T x={121 + i * 76} y={251}>{l}</T></g>
      ))}
      <g style={move(45 + s * 76, 140)}>
        <Box x={-24} y={-30} w={48} h={62} on />
        {range(3).map((i) => <rect key={i} x="-14" y={-16 + i * 13} width={s >= 1 ? 28 : 18} height="4" rx="2" fill={s >= 2 ? "#2bc4b4" : "#1f7fbf"} />)}
      </g>
      <At s={s} from={3}><circle cx="273" cy="70" r="14" fill="#1f7fbf" /><path d="M249 110a24 22 0 0148 0z" fill="#1f7fbf" /><Tick x={310} y={80} /></At>
    </>
  ),
  // Agent core with a ring of tools.
  "ai-agents": (s) => (
    <>
      {[["Calendar", 70, 60], ["CRM", 330, 60], ["Email", 70, 240], ["Database", 330, 240]].map(([l, x, y], i) => (
        <g key={l}>
          <At s={s} from={2}><Flow d={`M200 150L${x} ${y}`} /></At>
          <Box x={+x - 42} y={+y - 20} w={84} h={40} on={s >= 2 && i < 3} /><T x={+x} y={+y + 4}>{l}</T>
        </g>
      ))}
      <circle cx="200" cy="150" r="52" fill="none" stroke="#1f7fbf" strokeWidth="2" strokeDasharray="8 10" className="story-spin" />
      <circle cx="200" cy="150" r="36" fill="#1f7fbf" />
      <text x="200" y="155" textAnchor="middle" className="fill-white text-[13px] font-bold">Agent</text>
      {range(3).map((i) => <At key={i} s={s} from={1}><circle cx={180 + i * 20} cy="222" r="7" className="fill-surface stroke-teal" />{s > i + 1 && <Tick x={180 + i * 20} y={222} />}</At>)}
      <At s={s} from={3}><Box x={150} y={30} w={100} h={34} on /><T x={200} y={52}>Confirm?</T></At>
      <At s={s} from={4}><circle cx="200" cy="274" r="16" className="fill-tint" /><Tick x={200} y={274} /></At>
    </>
  ),
  // Chat window.
  "ai-chatbots": (s) => (
    <>
      <Box x={70} y={16} w={260} h={268} />
      <At s={s} from={0} x={40}><rect x="178" y="38" width="134" height="36" rx="16" fill="#1f7fbf" /><text x="245" y="61" textAnchor="middle" className="fill-white text-[12px]">Your question</text></At>
      <At s={s} from={1} x={-60}>{range(3).map((i) => <g key={i}><Box x={92 + i * 40} y={92} w={32} h={42} on={i === 1} /><path d={`M${99 + i * 40} 106h18m-18 9h18`} stroke="#1f7fbf" strokeWidth="2" /></g>)}</At>
      <At s={s} from={2}><rect x="88" y="152" width="170" height="62" rx="16" className="fill-mist" />{range(3).map((i) => <rect key={i} x="104" y={166 + i * 14} width={s >= 2 ? [138, 120, 90][i] : 0} height="5" rx="2" fill="#2bc4b4" style={{ transition: `width 1s ${i * 0.3}s` }} />)}</At>
      <At s={s} from={3}><path d="M292 158l20 8v14q-3 18-20 26-17-8-20-26v-14z" className="fill-tint stroke-teal" /><Tick x={291} y={182} /></At>
      <At s={s} from={4}><Box x={88} y={232} w={224} h={34} on /><T x={200} y={254}>Reply sent, or a person joins</T></At>
    </>
  ),
  // Documents become points; the nearest ones light up.
  "rag-systems": (s) => (
    <>
      {range(3).map((i) => <g key={i} style={move(20 + i * 8, 70 + i * 14)}><Box x={0} y={0} w={70} h={92} /><path d="M12 22h46m-46 16h46m-46 16h30" stroke="#1f7fbf" strokeWidth="3" /></g>)}
      {range(24).map((i) => {
        const near = [8, 9, 14].includes(i);
        return <circle key={i} r={near && s >= 2 ? 8 : 4} fill={near && s >= 2 ? "#2bc4b4" : "#1f7fbf"} style={move(145 + (i % 6) * 22 + ((i * 7) % 9), 80 + Math.floor(i / 6) * 34 + ((i * 5) % 11))} />;
      })}
      <At s={s} from={1} y={-30}><Box x={150} y={20} w={110} h={32} on /><T x={205} y={41}>Question?</T><Flow d="M205 52V118" /></At>
      <At s={s} from={3} x={30}><Box x={292} y={82} w={96} h={130} on />{range(5).map((i) => <rect key={i} x="304" y={98 + i * 15} width={i === 4 ? 40 : 70} height="5" rx="2" fill="#2bc4b4" />)}</At>
      <At s={s} from={4}><Flow d="M340 212C340 280 80 280 60 196" /><T x={200} y={286}>Source shown</T></At>
    </>
  ),
  // Scattered points tidy up, gain a trend line, then become bars.
  "data-intelligence": (s) => (
    <>
      <path d="M40 30V250H370" fill="none" className="stroke-line" strokeWidth="2" />
      {range(18).map((i) => <circle key={i} r="5" fill={i % 3 ? "#1f7fbf" : "#2bc4b4"} style={move(s === 0 ? 60 + ((i * 137) % 293) : 62 + i * 17, s === 0 ? 40 + ((i * 71) % 197) : 220 - i * 8 - ((i * 13) % 17) * (s >= 2 ? 1 : 2))} />)}
      <At s={s} from={2}><Flow d="M58 214L362 72" /></At>
      {range(6).map((i) => <rect key={i} x={62 + i * 51} y="80" width="28" height="170" rx="4" fill="#1f7fbf" opacity="0.35" style={{ transformOrigin: "0 250px", transform: `scaleY(${s >= 3 ? 0.25 + i * 0.14 : 0})`, transition: `transform .8s ${i * 0.1}s` }} />)}
      <At s={s} from={4} y={-40}><path d="M360 72V30h-44l10 10-10 10h44" fill="#2bc4b4" stroke="#2bc4b4" strokeWidth="2" /></At>
    </>
  ),
  // A product assembled layer by layer.
  "digital-engineering": (s) => (
    <>
      <rect x="60" y="30" width="280" height="210" rx="12" fill="none" className="stroke-blue" strokeWidth="2" strokeDasharray="7 7" />
      <At s={s} from={1} y={40}><Box x={60} y={30} w={280} h={210} /><rect x="76" y="70" width="70" height="150" rx="6" className="fill-mist" /><rect x="160" y="70" width="164" height="60" rx="6" fill="#1f7fbf" opacity="0.7" />{[30, 44, 58].map((d, i) => <circle key={d} cx={46 + d} cy="48" r="4" fill={i ? "#1f7fbf" : "#2bc4b4"} />)}</At>
      {range(5).map((i) => <rect key={i} x={160 + (i % 2) * 14} y={144 + i * 16} width={s >= 2 ? 130 - i * 14 : 0} height="7" rx="3" fill="#2bc4b4" style={{ transition: `width .7s ${i * 0.15}s` }} />)}
      <At s={s} from={3}>{range(3).map((i) => <g key={i}><circle cx="111" cy={98 + i * 46} r="13" className="fill-surface" /><Tick x={110} y={98 + i * 46} /></g>)}</At>
      <At s={s} from={4} y={60}><Flow d="M200 292V246" /><rect x="152" y="254" width="96" height="30" rx="15" fill="#1f7fbf" /><text x="200" y="274" textAnchor="middle" className="fill-white text-[13px] font-bold">Live</text></At>
    </>
  ),
  // Neural network training against a baseline.
  "custom-ai-ml": (s) => (
    <>
      {[3, 4, 2].map((n, l, all) => range(n).map((a) => {
        const x = 50 + l * 62, y = 150 - (n - 1) * 25 + a * 50;
        return (
          <g key={`${l}-${a}`}>
            {l < 2 && range(all[l + 1]).map((b) => <path key={b} d={`M${x} ${y}L${x + 62} ${150 - (all[l + 1] - 1) * 25 + b * 50}`} stroke="#1f7fbf" opacity={s >= 2 ? 0.8 : 0.2} className={s >= 2 ? "story-flow" : ""} />)}
            <circle cx={x} cy={y} r="10" fill={s >= 2 ? "#2bc4b4" : "#1f7fbf"} />
          </g>
        );
      }))}
      <Box x={212} y={60} w={176} h={170} />
      <At s={s} from={1}><path d="M224 130H376" stroke="#1f7fbf" strokeWidth="2" strokeDasharray="6 5" /><T x={300} y={123}>Baseline</T></At>
      <path d="M224 76C240 160 290 196 376 204" pathLength="1" fill="none" stroke="#2bc4b4" strokeWidth="3" strokeDasharray="1" strokeDashoffset={s >= 2 ? 0 : 1} style={{ transition: "stroke-dashoffset 2s" }} />
      <At s={s} from={3}><circle cx="376" cy="204" r="12" className="fill-tint" /><Tick x={376} y={204} /></At>
      <At s={s} from={4}><Flow d="M300 230V262H110V240" /><T x={205} y={280}>Serving and monitoring</T></At>
    </>
  ),
};

export function SolutionStory({ slug, title, steps }: { slug: string; title: string; steps: string[] }) {
  const [ref, visible] = useOnScreen<HTMLDivElement>("0px");
  const reduced = useReducedMotionPreference();
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const s = reduced && !held ? 4 : step;

  useEffect(() => {
    if (!visible || reduced || held) return;
    const id = setInterval(() => setStep((v) => (v + 1) % steps.length), 2600);
    return () => clearInterval(id);
  }, [visible, reduced, held, steps.length]);

  const scene = SCENES[slug];
  if (!scene) return null;
  return (
    <div ref={ref} className={`grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] ${visible ? "" : "story-paused"}`}>
      <div className="surface p-3 md:p-6">
        <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label={`${title}: ${steps[s]}`}>{scene(s)}</svg>
      </div>
      <ol className="space-y-2">
        {steps.map((label, i) => (
          <li key={label}>
            <button type="button" aria-pressed={i === s} onClick={() => { setHeld(true); setStep(i); }} className={`w-full rounded-xl border px-4 py-3 text-left transition ${i === s ? "border-teal bg-tint" : "border-line bg-surface"}`}>
              <span className="block font-semibold text-navy">{i + 1}. {label}</span>
              <span className="block text-sm leading-6 text-ink">{NOTES[slug]?.[i]}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
