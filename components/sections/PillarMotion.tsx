export type PillarKind = "intelligence" | "automation" | "engineering" | "data";

const box = "fill-surface stroke-line";
const delay = (s: number) => ({ animationDelay: `${s}s` });
const layers = [[40, [35, 70, 105]], [120, [20, 53, 87, 120]], [200, [50, 90]]] as const;

export function PillarMotion({ kind }: { kind: PillarKind }) {
  return (
    <svg viewBox="0 0 240 140" aria-hidden="true" className="h-40 w-full">
      {kind === "intelligence" &&
        layers.slice(0, 2).flatMap(([x, ys], l) =>
          ys.flatMap((y, i) => layers[l + 1][1].map((y2, j) => <path key={`${l}-${i}-${j}`} d={`M${x} ${y}L${layers[l + 1][0]} ${y2}`} className="pm-flow stroke-teal/50" fill="none" style={delay((i + j) * 0.3)} />)),
        )}
      {kind === "intelligence" && layers.flatMap(([x, ys], l) => ys.map((y, i) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" className="pm-pulse fill-surface stroke-teal" strokeWidth="2.5" style={delay(l * 0.5 + i * 0.1)} />))}

      {kind === "automation" && (
        <>
          <path d="M45 70H105M135 70C160 70 150 32 178 32M135 70C160 70 150 108 178 108" className="pm-flow stroke-teal" fill="none" strokeWidth="2" />
          <rect x="10" y="52" width="36" height="36" rx="10" className={box} />
          <path d="M19 62h18v16H19zM19 62l9 9 9-9" className="stroke-blue" fill="none" strokeWidth="2" />
          <circle cx="120" cy="70" r="18" className={box} />
          <circle cx="120" cy="70" r="10" className="pm-spin stroke-teal" fill="none" strokeWidth="5" strokeDasharray="5 3" />
          {[32, 108].map((y, i) => (
            <g key={y}>
              <rect x="178" y={y - 18} width="50" height="36" rx="10" className={box} />
              <path d={`M192 ${y}l8 7 14-14`} className="pm-draw stroke-teal" fill="none" strokeWidth="3" pathLength="1" style={delay(i * 1.2)} />
            </g>
          ))}
        </>
      )}

      {kind === "engineering" && (
        <>
          <rect x="24" y="12" width="192" height="116" rx="12" className={box} />
          <path d="M24 34H216" className="stroke-line" />
          {[38, 50, 62].map((x) => <circle key={x} cx={x} cy="23" r="3" className="fill-teal" />)}
          {[70, 100, 52, 88, 62].map((w, i) => <rect key={i} x={i % 4 ? 52 : 38} y={46 + i * 15} width={w} height="6" rx="3" className={`pm-type ${i % 2 ? "fill-blue" : "fill-teal"}`} style={delay(i * 0.35)} />)}
          <rect x="164" y="50" width="38" height="28" rx="6" className="pm-pulse fill-blue/20 stroke-blue" />
          <rect x="164" y="88" width="38" height="28" rx="6" className="pm-pulse fill-teal/20 stroke-teal" style={delay(1)} />
        </>
      )}

      {kind === "data" && (
        <>
          <path d="M20 122H220" className="stroke-line" />
          {[34, 52, 44, 72, 96].map((h, i) => <rect key={i} x={32 + i * 37} y={122 - h} width="22" height={h} rx="4" className={`pm-grow ${i % 2 ? "fill-teal" : "fill-blue"}`} style={delay(i * 0.18)} />)}
          <path d="M43 72L80 56L117 62L154 34L191 12" className="pm-draw stroke-teal" fill="none" strokeWidth="3" pathLength="1" />
        </>
      )}
    </svg>
  );
}
