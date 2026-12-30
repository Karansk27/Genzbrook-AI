/** Renders the lightweight markup used by posts. Output is React text, so it is escaped. */
export function RichText({ source }: { source: string }) {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-5 text-[1.05rem] leading-8 text-[#33506d]">
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          const [heading, ...rest] = block.split("\n");
          return (
            <div key={i} className="space-y-5">
              <h2 className="pt-4 text-2xl font-bold text-navy">{heading.slice(3)}</h2>
              {rest.length > 0 && <RichText source={rest.join("\n")} />}
            </div>
          );
        }
        const lines = block.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-teal">
              {lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}
            </ul>
          );
        }
        return <p key={i}>{block}</p>;
      })}
    </div>
  );
}
