import { statusLabel } from "@/lib/admin/inbox";
import { cn } from "@/lib/utils/cn";

const tones: Record<string, string> = {
  published: "border-[#9fdcd2] bg-[#effbf9] text-[#0f6f62]",
  subscribed: "border-[#9fdcd2] bg-[#effbf9] text-[#0f6f62]",
  new: "border-[#b9dbf0] bg-mist text-link",
  in_progress: "border-[#f0d9a8] bg-[#fff8e8] text-[#7a5200]",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("tech-label rounded-full border px-2.5 py-0.5", tones[status] ?? "border-line bg-soft text-ink")}>
      {statusLabel(status)}
    </span>
  );
}
