"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Localized, LanguageSelect } from "@/components/i18n/language";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ButtonLink } from "@/components/ui/Button";
import { navigation } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  // Menus remember the page they were opened on, so navigating closes them automatically.
  const [open, setOpen] = useState<{ label: string; path: string } | null>(null);
  const [mobile, setMobile] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const active = open?.path === pathname ? navigation.find((g) => g.label === open.label) : undefined;
  const mobileOpen = mobile === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Return focus to the control that opened the panel.
      const trigger = header.current?.querySelector<HTMLButtonElement>("nav button[aria-expanded='true']");
      trigger?.focus();
      setOpen(null);
      if (mobileOpen) {
        setMobile(null);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    document.documentElement.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const wide = window.matchMedia("(min-width: 1024px)");
    const closeOnWide = () => wide.matches && setMobile(null);
    wide.addEventListener("change", closeOnWide);
    return () => {
      document.documentElement.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      wide.removeEventListener("change", closeOnWide);
    };
  }, [mobileOpen]);

  const show = (label: string) => {
    clearTimeout(closeTimer.current);
    setOpen({ label, path: pathname });
  };
  const hideSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };
  const closeAll = () => {
    setOpen(null);
    setMobile(null);
  };

  return (
    <header
      ref={header}
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || active || mobileOpen ? "border-line bg-surface/95 backdrop-blur-xl" : "border-transparent bg-surface/80 backdrop-blur",
      )}
      onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
      }}
    >
      <div className="shell flex h-[4.75rem] items-center justify-between gap-4 !w-[min(100%-2rem,82rem)]">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((group) => (
              <li key={group.label}>
                <button
                  type="button"
                  aria-expanded={active?.label === group.label}
                  aria-controls="mega-menu"
                  onClick={() => (active?.label === group.label ? setOpen(null) : show(group.label))}
                  onPointerEnter={(e) => e.pointerType === "mouse" && show(group.label)}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.93rem] font-medium transition-colors hover:bg-mist hover:text-link",
                    (active?.label === group.label || pathname.startsWith(group.href)) && "text-link",
                  )}
                >
                  {group.label}
                  <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform", active?.label === group.label && "rotate-180")} />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <LanguageSelect />
            <ThemeToggle />
            <span className="hidden xl:inline-flex">
              <ButtonLink className="whitespace-nowrap" href="/demo#request" variant="secondary" size="sm"><Localized k="nav.demo" /></ButtonLink>
            </span>
            <ButtonLink className="whitespace-nowrap" href="/book-a-call" size="sm"><Localized k="nav.book" /></ButtonLink>
          </div>
          <button
            ref={toggle}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobile(mobileOpen ? null : pathname)}
          >
            {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-menu lg:block"
            onPointerEnter={() => clearTimeout(closeTimer.current)}
          >
            <div className="shell grid grid-cols-[14rem_1fr] gap-10 py-8">
              <div>
                <Link href={active.href} onClick={closeAll} className="font-display text-xl font-bold hover:text-link">
                  {active.label}
                </Link>
                <p className="mt-2 text-sm leading-6 text-ink">{active.intro}</p>
                {active.feature && (
                  <Link href={active.feature.href} onClick={closeAll} className="mt-5 block rounded-2xl bg-mist p-4 transition hover:bg-tint">
                    <span className="font-display text-sm font-bold">{active.feature.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-ink">{active.feature.text}</span>
                    <span className="mt-2 block text-xs font-semibold text-link">{active.feature.cta}</span>
                  </Link>
                )}
              </div>
              <ul className="grid grid-cols-3 content-start gap-1">
                {active.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={closeAll} className="group flex gap-3 rounded-xl p-3 transition hover:bg-soft">
                      <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full border-2 border-blue transition group-hover:border-teal group-hover:bg-teal" />
                      <span>
                        <span className="block text-sm font-semibold">{link.label}</span>
                        <span className="mt-0.5 block text-xs text-ink">{link.hint}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          data-lenis-prevent
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain border-t border-line bg-surface px-5 pb-10 pt-2 lg:hidden"
        >
          {navigation.map((group) => (
            <div key={group.label} className="border-b border-line">
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-left font-display text-lg font-bold"
                aria-expanded={expanded === group.label}
                onClick={() => setExpanded(expanded === group.label ? null : group.label)}
              >
                {group.label}
                <ChevronDown aria-hidden="true" className={cn("size-5 transition-transform", expanded === group.label && "rotate-180")} />
              </button>
              {expanded === group.label && (
                <ul className="pb-4">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-[0.95rem] hover:bg-soft">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {group.feature && (
                    <li>
                      <Link href={group.feature.href} onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-link">
                        {group.feature.title}
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </div>
          ))}
          <div className="mt-6 flex items-center gap-3">
            <LanguageSelect className="flex-1" />
            <ThemeToggle />
          </div>
          <div className="mt-4 grid gap-3" onClick={closeAll}>
            <ButtonLink href="/book-a-call"><Localized k="nav.book" /></ButtonLink>
            <ButtonLink href="/demo#request" variant="secondary"><Localized k="nav.demo" /></ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
