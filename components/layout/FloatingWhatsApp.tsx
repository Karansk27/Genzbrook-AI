import { MessageCircle } from "lucide-react";

/** A quiet, always-available route to a conversation. Renders nothing until a WhatsApp number is set. */
export function FloatingWhatsApp({ whatsapp }: { whatsapp: string }) {
  const number = whatsapp.replace(/\D/g, "");
  if (!number) return null;

  const text = encodeURIComponent("Hi Genzbrook AI, I would like to discuss a project.");

  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Genzbrook AI on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-white/70 bg-[#1a6fa6] py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(11,42,74,0.55)] transition hover:brightness-110 focus-visible:outline-teal sm:bottom-7 sm:right-7"
    >
      <MessageCircle aria-hidden="true" className="size-5 transition group-hover:scale-110" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
