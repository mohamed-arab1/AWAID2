"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BrandLogo } from "./BrandLogo";
import { LocaleSwitcher } from "./LocaleSwitcher";

const serviceLinks = [
  { href: "/services/debt-collection" as const, key: "debtCollection" as const },
  { href: "/services/asset-recovery" as const, key: "assetRecovery" as const },
  { href: "/services/storage" as const, key: "storage" as const },
  { href: "/services/auctions" as const, key: "auctions" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const links = [
    { href: "/", label: t("home") },
    { href: "/our-story", label: t("ourStory") },
    { href: "/our-partners", label: t("partners") },
    { href: "/our-people", label: t("team") },
    { href: "/awaed-khair", label: t("awaedKhair") },
    { href: "/contact-us", label: t("contact") },
  ] as const;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/95 backdrop-blur-md">
      <a
        href="#site-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo variant="light" className="h-11 w-auto shrink-0" priority />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.slice(0, 4).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                isActive(link.href)
                  ? "text-brand"
                  : "text-ink-soft hover:text-brand"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition ${
                pathname.startsWith("/services")
                  ? "text-brand"
                  : "text-ink-soft hover:text-brand"
              }`}
            >
              {t("services")}
              <span aria-hidden className="text-[10px]">
                ▾
              </span>
            </Link>
            {servicesOpen && (
              <div className="absolute inset-inline-start-0 top-full z-50 min-w-56 rounded-xl border border-line bg-paper p-2 shadow-lg">
                {serviceLinks.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="block rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-surface hover:text-brand"
                  >
                    {t(s.key)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {links.slice(4).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                isActive(link.href)
                  ? "text-brand"
                  : "text-ink-soft hover:text-brand"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Link
            href="/request-service"
            className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark sm:inline-flex"
          >
            {t("requestService")}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line lg:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
            <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wide text-muted">
              {t("services")}
            </p>
            {serviceLinks.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-ink-soft hover:bg-surface"
              >
                {t(s.key)}
              </Link>
            ))}
            <Link
              href="/request-service"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-brand px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              {t("requestService")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
