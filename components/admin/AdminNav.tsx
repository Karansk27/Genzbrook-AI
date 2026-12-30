"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

export function AdminNav({ groups }: { groups: { title: string; links: { href: string; label: string; badge?: number }[] }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-0">
      {groups.map((group) => (
        <div key={group.title} className="flex gap-1 lg:flex-col">
          <p className="hidden px-3 pb-1 text-xs font-semibold text-ink lg:block">{group.title}</p>
          {group.links.map((link) => {
            const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap",
                  active ? "bg-mist text-link" : "text-navy hover:bg-soft",
                )}
              >
                {link.label}
                {Boolean(link.badge) && <span className="rounded-full bg-[#157a72] px-2 text-xs font-bold text-white">{link.badge}</span>}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
