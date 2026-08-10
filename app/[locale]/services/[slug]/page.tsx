import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getContent, getService, serviceSlugs } from "@/content";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/PageChrome";
import { FadeIn } from "@/components/FadeIn";
import { CTABand } from "@/components/CTABand";
import { routing, type Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(locale as Locale, slug);
  if (!service) return {};
  return pageMetadata(locale as Locale, {
    title: service.title,
    description: service.summary,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = getService(locale as Locale, slug);
  if (!service) notFound();
  const c = getContent(locale as Locale);
  const t = await getTranslations("common");
  const tNav = await getTranslations("nav");
  const jsonLd = serviceJsonLd(locale as Locale, {
    title: service.title,
    description: service.description,
    slug: service.slug,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title={service.title}
        lead={service.summary}
        eyebrow={service.number}
      />
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-7">
            {service.company ? (
              <p className="mb-4 text-sm font-semibold text-brand">
                {service.company}
              </p>
            ) : null}
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {service.description}
            </p>
            <ul className="mt-8 space-y-3">
              {service.bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink"
                >
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  {b}
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-8 inline-flex text-sm font-semibold text-brand"
            >
              ← {t("backToServices")}
            </Link>
          </FadeIn>
          <FadeIn className="lg:col-span-5" delay={0.1}>
            <aside className="rounded-2xl bg-ink p-7 text-white">
              <h2 className="text-lg font-bold">
                {locale === "ar" ? "قطاعات أخرى" : "Other sectors"}
              </h2>
              <ul className="mt-5 space-y-3">
                {c.services.items
                  .filter((s) => s.slug !== service.slug)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block rounded-lg border border-white/10 px-4 py-3 text-sm transition hover:border-brand hover:text-brand"
                      >
                        <span className="font-mono text-xs text-brand">
                          {s.number}
                        </span>
                        <span className="mt-1 block font-medium">{s.title}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </aside>
          </FadeIn>
        </div>
      </section>
      <CTABand
        title={c.home.ctaTitle}
        primaryHref="/request-service"
        primaryLabel={tNav("requestService")}
        secondaryHref="/contact-us"
        secondaryLabel={tNav("contact")}
      />
    </>
  );
}
