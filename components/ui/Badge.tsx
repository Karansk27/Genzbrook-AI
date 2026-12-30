import { cn } from "@/lib/utils/cn";

const tones: Record<string, string> = {
  Available: "border-teal/50 bg-tint text-navy",
  Live: "border-teal/50 bg-tint text-navy",
  Beta: "border-[#b5d9f0] bg-mist text-link",
  "Coming Soon": "border-field bg-soft text-navy",
  Concept: "border-dashed border-field bg-surface text-ink",
};

export function Badge({ children, tone, className }: { children: React.ReactNode; tone?: string; className?: string }) {
  const label = tone ?? (typeof children === "string" ? children : "");
  return (
    <span
      className={cn(
        "tech-label inline-flex items-center rounded-full border px-2.5 py-1 leading-none",
        tones[label] ?? "border-line bg-soft text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
