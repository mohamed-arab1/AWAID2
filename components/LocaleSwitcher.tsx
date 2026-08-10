"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const next = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: next })}
      className="rounded-md border border-line px-3 py-1.5 text-sm font-medium text-ink-soft transition hover:border-brand hover:text-brand"
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      {routing.locales
        .filter((l) => l !== locale)
        .map((l) => (l === "ar" ? "العربية" : "EN"))
        .join("")}
    </button>
  );
}
