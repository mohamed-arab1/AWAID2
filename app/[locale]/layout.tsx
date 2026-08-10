import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Tajawal } from "next/font/google";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  organizationJsonLd,
  localBusinessJsonLd,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: isAr ? siteConfig.nameAr : siteConfig.nameEn,
      template: isAr
        ? `%s | مجموعة عوائد الراقية`
        : `%s | Awaed Al-Raqiya Group`,
    },
    description: isAr
      ? "المنظومة المتكاملة لإدارة الأصول وتحصيل ديون جهات التمويل"
      : "The integrated ecosystem for asset management and finance-entity debt collection",
    icons: { icon: "/brand/logo-light.png" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const org = organizationJsonLd(locale as Locale);
  const local = localBusinessJsonLd(locale as Locale);

  return (
    <html lang={locale} dir={dir} className={tajawal.variable}>
      <body className="min-h-screen bg-paper font-sans text-ink-soft antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(local) }}
        />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="site-content">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
