import { Briefcase, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { FlowLines } from "@/components/animations/FlowLines";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Logo } from "@/components/navigation/Logo";
import type { SiteSettings } from "@/types/content";

const columns = [
  {
    title: "Company",
    links: [["About Us", "/company"], ["Our Approach", "/company/approach"], ["Careers", "/company/careers"], ["Contact", "/contact"]],
  },
  {
    title: "Explore",
    links: [["Products", "/products"], ["Solutions", "/solutions"], ["Industries", "/industries"], ["Portfolio", "/portfolio"]],
  },
  {
    title: "Resources",
    links: [["Blog", "/resources/blog"], ["Case Studies", "/resources/case-studies"], ["FAQs", "/resources/faqs"], ["Documentation", "/resources/documentation"]],
  },
];

function Contact({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue" />
      {value ? (
        <a href={href} className="break-all hover:text-link" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {label === "Email" || label === "Phone" ? value : label}
        </a>
      ) : (
        // No invented contact details, and no dead links.
        <span className="text-ink">{label}: not added yet</span>
      )}
    </li>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="relative border-t border-line bg-soft">
      <FlowLines className="absolute inset-x-0 top-0 h-24 opacity-50" />
      <div className="shell relative py-16">
        <div className="grid gap-8 rounded-3xl border border-line bg-surface p-6 md:grid-cols-2 md:items-center md:p-10">
          <div>
            <h2 className="h-card">Notes on practical AI</h2>
            <p className="mt-2 text-sm leading-6 text-ink">Occasional updates on what we are building and learning.</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 font-display font-bold">Flowing Intelligence.</p>
            <p className="mt-1 text-sm text-ink">AI Solutions &amp; Automation</p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-bold">{column.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-ink hover:text-link">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="text-sm font-bold">Connect</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <Contact icon={Mail} label="Email" value={settings.email} href={`mailto:${settings.email}`} />
              <Contact icon={Phone} label="Phone" value={settings.phone} href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} />
              <Contact icon={Briefcase} label="LinkedIn" value={/^https:\/\//.test(settings.linkedin) ? settings.linkedin : ""} href={settings.linkedin} />
              <Contact icon={MessageCircle} label="WhatsApp" value={settings.whatsapp.replace(/\D/g, "")} href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`} />
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 Genzbrook AI. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            <li><Link href="/privacy" className="hover:text-link">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-link">Terms of Service</Link></li>
            <li><Link href="/cookies" className="hover:text-link">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
