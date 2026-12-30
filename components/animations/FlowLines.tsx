import { cn } from "@/lib/utils/cn";

const paths = [
  "M-40 150 C 220 40, 420 230, 690 120 S 1110 40, 1480 150",
  "M-40 185 C 260 90, 470 260, 740 150 S 1150 90, 1480 120",
  "M-40 110 C 180 0, 440 180, 660 95 S 1090 10, 1480 190",
];

/** The stream from the logo: layered curves with light travelling along them. */
export function FlowLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none w-full", className)}
      fill="none"
    >
      <defs>
        <linearGradient id="flow" x1="0" x2="1">
          <stop offset="0" stopColor="#1F7FBF" />
          <stop offset="1" stopColor="#2BC4B4" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="url(#flow)" strokeOpacity={0.2} strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
          <path
            d={d}
            className="flow-dash"
            style={{ animationDelay: `${i * -2.8}s` }}
            stroke="url(#flow)"
            strokeWidth={2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
    </svg>
  );
}
