import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";
import { getContent } from "@/content";

export function buildAlternates(path: string): Metadata["alternates"] {
  const normalized = path === "/" ? "" : path;
  return {
    canonical: `${siteConfig.url}/ar${normalized}`,
    languages: {
      ar: `${siteConfig.url}/ar${normalized}`,
      en: `${siteConfig.url}/en${normalized}`,
      "x-default": `${siteConfig.url}/ar${normalized}`,
    },
  };
}

export function pageMetadata(
  locale: Locale,
  opts: {
    title: string;
    description: string;
    path: string;
  }
): Metadata {
  const isAr = locale === "ar";
  const siteName = isAr ? siteConfig.nameAr : siteConfig.nameEn;

  return {
    title: opts.title,
    description: opts.description,
    alternates: buildAlternates(opts.path),
    openGraph: {
      type: "website",
      locale: isAr ? "ar_SA" : "en_US",
      url: `${siteConfig.url}/${locale}${opts.path === "/" ? "" : opts.path}`,
      siteName,
      title: opts.title,
      description: opts.description,
      images: [
        {
          url: `${siteConfig.url}/brand/logo-light.png`,
          width: 180,
          height: 72,
          alt: "عوائد الراقية | Awaed Al-Raqiya",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
    },
    robots: { index: true, follow: true },
  };
}

export function organizationJsonLd(locale: Locale) {
  const c = getContent(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: locale === "ar" ? siteConfig.nameAr : siteConfig.nameEn,
    alternateName: [
      siteConfig.nameAr,
      siteConfig.nameEn,
      "عوائد الراقية",
      "Awaed Al Raqiya",
    ],
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo-light.png`,
    email: siteConfig.email,
    telephone: `+966${siteConfig.phone.replace(/^800/, "800")}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jeddah",
      postalCode: "21466",
      addressCountry: "SA",
      postOfficeBoxNumber: "25160",
    },
    description: c.meta.homeDescription,
    areaServed: "SA",
  };
}

export function localBusinessJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: locale === "ar" ? siteConfig.nameAr : siteConfig.nameEn,
    image: `${siteConfig.url}/brand/logo-light.png`,
    url: siteConfig.url,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "P.O. Box 25160",
      addressLocality: "Jeddah",
      postalCode: "21466",
      addressCountry: "SA",
    },
    priceRange: "$$",
  };
}

export function serviceJsonLd(
  locale: Locale,
  service: { title: string; description: string; slug: string }
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: locale === "ar" ? siteConfig.nameAr : siteConfig.nameEn,
    },
    areaServed: "SA",
    url: `${siteConfig.url}/${locale}/services/${service.slug}`,
  };
}
