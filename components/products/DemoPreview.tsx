import { demos } from "@/content/site";

type Demo = (typeof demos)[number];

/** Embeds the live demo when its address is configured; otherwise shows an example exchange, clearly labelled. */
export function DemoPreview({ demo }: { demo: Demo }) {
  if (demo.url) {
    return (
      <div className="surface overflow-hidden p-2">
        <iframe
          src={demo.url}
          title={`${demo.title}: live demo`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="microphone; clipboard-write"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          className="h-[34rem] w-full rounded-xl border-0 bg-soft"
        />
        <p className="px-3 py-2 text-xs text-ink">Live demonstration. Responses come from the demo service and may differ from a final configuration.</p>
      </div>
    );
  }

  return (
    <div className="surface p-6 md:p-8">
      <p className="tech-label text-link">Sample conversation</p>
      <p className="mt-1 text-sm text-ink">The live demo is not connected yet, so this shows an example exchange.</p>
      <div className="mt-6 space-y-3">
        {demo.sample.map((line, i) => (
          <p
            key={line}
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${i % 2 === 0 ? "rounded-bl-sm bg-mist" : "ml-auto rounded-br-sm bg-[#1a6fa6] text-white"}`}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
