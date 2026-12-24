"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { TrackedLink } from "@/components/shared/TrackedLink";
import { contacts, waMessages } from "@/content/data/contacts";
import { telLink, waLink } from "@/lib/links";
import { localizedHref, pick, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";
import { useScrolled } from "@/hooks/useScrolled";
import { textLinkClass } from "@/components/shared/Button";
import { AuditButton } from "@/components/shared/AuditButton";
import { NavDropdown } from "./NavDropdown";
import { cn } from "@/lib/utils";

const headerIconClass =
  "flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9 border border-line-strong text-text-muted transition-colors hover:border-accent/40 hover:text-text";

const NAV = [
  { key: "crm", href: "/crm" },
  { key: "websites", href: "/web" },
  { key: "oneC", href: "/1c" },
  { key: "amocrm", href: "/amocrm" },
  { key: "support", href: "/support" },
  { key: "cases", href: "/cases" },
  { key: "reviews", href: "/reviews" },
  { key: "about", href: "/about" },
] as const;

/** Sub-items of «Сервисы», shown right before the item with key SERVICES_BEFORE. */
const SERVICES = [
  { key: "moysklad", href: "/moysklad" },
  { key: "sipuni", href: "/sipuni" },
  { key: "wazzup", href: "/wazzup" },
  { key: "binotel", href: "/binotel" },
] as const;
const SERVICES_BEFORE = "cases";

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const scrolled = useScrolled(8);
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === localizedHref(locale, href);

  return (
    <header
      className={cn(
        "glass-nav sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line shadow-[0_10px_30px_-14px_rgba(0,0,0,0.7)]"
          : "border-b border-white/5",
      )}
    >
      {/* Wider than the page: nine menu items do not fit into the page column. */}
      <Container className="xl:max-w-[80rem]">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          <Link href={localizedHref(locale, "/")} aria-label="InsightIT" className="shrink-0">
            <Logo className="[&_img]:h-7 [&>span]:text-base sm:[&_img]:h-9 sm:[&>span]:text-lg" />
          </Link>

          <nav className="hidden items-center xl:flex">
            {NAV.map((item) => (
              <Fragment key={item.key}>
                {item.key === SERVICES_BEFORE && (
                  <NavDropdown
                    label={dict.nav.integrations}
                    items={SERVICES.map((sub) => ({
                      label: dict.nav[sub.key],
                      href: localizedHref(locale, sub.href),
                      active: isActive(sub.href),
                    }))}
                  />
                )}
                <Link
                  href={localizedHref(locale, item.href)}
                  className={cn(
                    "group relative rounded-full px-2 py-2 text-center text-sm font-medium leading-tight transition-colors",
                    isActive(item.href) ? "text-text" : "text-text-muted hover:text-text",
                    // Short labels like «О нас» must not break into two lines.
                    dict.nav[item.key].length <= 8 && "whitespace-nowrap",
                  )}
                >
                  {dict.nav[item.key]}
                  <span
                    className={cn(
                      "absolute inset-x-2 -bottom-px h-px bg-gradient-to-r from-accent to-accent-2 transition-all duration-300",
                      isActive(item.href) ? "opacity-100" : "opacity-0 group-hover:opacity-60",
                    )}
                  />
                </Link>
              </Fragment>
            ))}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <TrackedLink
              goal="tel_click"
              trackParams={{ place: "header" }}
              href={telLink(contacts.phone)}
              aria-label={contacts.phone}
              className={headerIconClass}
            >
              <Phone size={16} />
            </TrackedLink>
            <TrackedLink
              goal="wa_click"
              trackParams={{ place: "header" }}
              href={waLink(contacts.whatsapp, pick(waMessages.general, locale))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={headerIconClass}
            >
              <MessageCircle size={16} />
            </TrackedLink>
            <ThemeToggle />
            <LanguageToggle locale={locale} />
          </div>

          <div className="flex items-center gap-1 sm:gap-2 xl:hidden">
            <TrackedLink
              goal="tel_click"
              trackParams={{ place: "header" }}
              href={telLink(contacts.phone)}
              aria-label={contacts.phone}
              className={headerIconClass}
            >
              <Phone size={16} />
            </TrackedLink>
            <TrackedLink
              goal="wa_click"
              trackParams={{ place: "header" }}
              href={waLink(contacts.whatsapp, pick(waMessages.general, locale))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={headerIconClass}
            >
              <MessageCircle size={16} />
            </TrackedLink>
            <LanguageToggle locale={locale} />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? dict.common.close : dict.common.menu}
              aria-expanded={open}
              className="rounded-full border border-line-strong p-1.5 sm:p-2 text-text-muted transition-colors hover:text-text"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass-nav overflow-hidden border-b border-line xl:hidden"
          >
            <Container>
              <nav className="flex flex-col gap-1 py-4">
                {NAV.map((item) => (
                  <Fragment key={item.key}>
                    {item.key === SERVICES_BEFORE && (
                      <div role="group" aria-label={dict.nav.integrations} className="px-4 py-3">
                        <p className="text-sm font-medium text-text-muted">{dict.nav.integrations}</p>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {SERVICES.map((sub) => (
                            <Link
                              key={sub.key}
                              href={localizedHref(locale, sub.href)}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "flex min-h-11 items-center rounded-xl border border-line px-4 text-sm font-medium transition-colors",
                                isActive(sub.href)
                                  ? "border-accent/40 bg-surface-2 text-text"
                                  : "text-text-muted hover:bg-surface-2/60 hover:text-text",
                              )}
                            >
                              {dict.nav[sub.key]}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    <Link
                      href={localizedHref(locale, item.href)}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-surface-2 text-text"
                          : "text-text-muted hover:bg-surface-2/60 hover:text-text",
                      )}
                    >
                      {dict.nav[item.key]}
                    </Link>
                  </Fragment>
                ))}
                <div className="mt-1 flex items-center justify-between rounded-xl px-4 py-2.5">
                  <span className="text-sm font-medium text-text-muted">{dict.common.theme}</span>
                  <ThemeToggle />
                </div>
                <AuditButton locale={locale} place="menu" className="mt-2 w-full" />
                <Link
                  href={localizedHref(locale, "/#contacts")}
                  onClick={() => setOpen(false)}
                  className={cn(textLinkClass, "mt-3 self-center")}
                >
                  {dict.common.leaveRequest}
                </Link>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
