import { Bot, ChartNoAxesCombined, FileSearch, MessageCircle, Mic } from "lucide-react";
import Link from "next/link";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { demos } from "@/content/site";

const icons = { chatbot: Bot, "voice-agent": Mic, "whatsapp-agent": MessageCircle, "analytics-dashboard": ChartNoAxesCombined, "rag-assistant": FileSearch };

export function DemoList({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {demos.map((demo) => {
        const Icon = icons[demo.slug];
        return (
          <li key={demo.slug} className="relative">
            <SpotlightCard className="flex h-full flex-col items-start p-5">
              <Icon aria-hidden="true" className="size-7 text-blue" />
              <Heading className="h-card mt-4 !text-base">{demo.title}</Heading>
              <p className="mt-2 flex-1 text-sm leading-6 text-ink">{demo.text}</p>
              <Badge className="mt-4" tone={demo.url ? "Live" : "Concept"}>{demo.url ? "Live" : "Not connected yet"}</Badge>
              <Link href={`/demo/${demo.slug}`} className="mt-4 text-sm font-semibold text-link after:absolute after:inset-0">
                {demo.url ? "Try the demo" : "See sample script"}
                <span className="sr-only">: {demo.title}</span>
              </Link>
            </SpotlightCard>
          </li>
        );
      })}
    </ul>
  );
}
