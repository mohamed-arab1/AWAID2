import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const links = [
    { href: "/" as const, label: tNav("home") },
    { href: "/our-story" as const, label: tNav("ourStory") },
    { href: "/services" as const, label: tNav("services") },
    { href: "/our-people" as const, label: tNav("team") },
    { href: "/awaed-khair" as const, label: tNav("awaedKhair") },
    { href: "/contact-us" as const, label: tNav("contact") },
  ];

  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <BrandLogo variant="dark" className="h-12 w-auto brightness-0 invert" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            {t("tagline")}
          </p>
          <p className="mt-3 text-sm font-medium text-brand">{t("licensed")}</p>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-white">{tNav("home")}</h2>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h2 className="text-sm font-semibold text-white">
            {locale === "ar" ? "تواصل" : "Contact"}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>{locale === "ar" ? siteConfig.address.ar : siteConfig.address.en}</li>
            <li>
              <a
                href={`tel:${siteConfig.phone}`}
                className="transition hover:text-brand"
                dir="ltr"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition hover:text-brand"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {t("rights")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-brand">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="hover:text-brand">
              {t("terms")}
            </Link>
            <Link href="/cookies" className="hover:text-brand">
              {t("cookies")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
