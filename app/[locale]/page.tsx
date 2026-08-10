import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { FadeIn } from "@/components/FadeIn";
import { CTABand } from "@/components/CTABand";
import { SectionHeading } from "@/components/PageChrome";
import { BrandLogo } from "@/components/BrandLogo";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.meta.homeTitle,
    description: c.meta.homeDescription,
    path: "/",
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);
  const t = await getTranslations("nav");
  const cities =
    locale === "ar" ? siteConfig.cities : siteConfig.citiesEn;

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden bg-ink text-white">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(2,178,168,0.35),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(2,178,168,0.12),transparent_50%)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 brand-pattern opacity-50" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn>
            <BrandLogo
              variant="dark"
              className="mb-8 h-16 w-auto brightness-0 invert sm:h-20"
              priority
            />
            <p className="text-sm font-semibold tracking-wide text-brand">
              {c.home.heroEyebrow}
            </p>
            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {c.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-white/75 sm:text-xl">
              {c.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="inline-flex rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                {c.home.heroPrimary}
              </Link>
              <Link
                href="/services"
                className="inline-flex rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand hover:text-brand"
              >
                {c.home.heroSecondary}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {c.home.stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.06}>
              <div className="text-center md:text-start">
                <p className="text-3xl font-extrabold text-brand sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <FadeIn>
            <SectionHeading title={c.home.introTitle} lead={c.home.introLead} />
            <p className="mt-6 text-base leading-relaxed text-muted">
              {c.home.introBody}
            </p>
            <p className="mt-6 inline-flex rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
              {c.home.introBadge}
            </p>
            <div className="mt-6">
              <Link
                href="/our-story"
                className="text-sm font-semibold text-brand hover:text-brand-dark"
              >
                {t("learnMore")} →
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-2xl border border-line border-s-4 border-s-brand bg-surface p-6 sm:p-8 lg:p-10">
              <h3 className="text-xl font-bold leading-snug text-ink sm:text-2xl">
                {locale === "ar"
                  ? "دورة حياة الأصل المتعثر"
                  : "Distressed asset lifecycle"}
              </h3>
              <ol className="mt-6 space-y-5">
                {c.services.items.map((s) => (
                  <li key={s.slug} className="flex items-start gap-3 sm:gap-4">
                    <span className="shrink-0 pt-0.5 font-mono text-sm font-bold tabular-nums text-brand">
                      {s.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug text-ink">
                        {s.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {s.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title={c.home.whyTitle} />
          </FadeIn>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.home.whyItems.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <article className="h-full rounded-2xl border border-line bg-paper p-6 transition hover:border-brand/40">
                  <div className="mb-4 h-1 w-10 rounded-full bg-brand" />
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/why-us"
              className="text-sm font-semibold text-brand hover:text-brand-dark"
            >
              {t("learnMore")} →
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title={c.home.servicesTitle}
              lead={c.home.servicesLead}
            />
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {c.services.items.map((s, i) => (
              <FadeIn key={s.slug} delay={i * 0.05}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-brand hover:shadow-sm"
                >
                  <span className="font-mono text-sm font-bold text-brand">
                    {s.number}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-ink group-hover:text-brand">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {s.summary}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-brand">
                    {t("learnMore")} →
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title={c.home.locationsTitle}
              lead={c.home.locationsLead}
            />
          </FadeIn>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {cities.map((city, i) => (
              <FadeIn key={city} delay={i * 0.04}>
                <div className="rounded-xl border border-line bg-paper px-4 py-5 text-center text-sm font-semibold text-ink">
                  {city}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={c.home.ctaTitle}
        subtitle={c.home.ctaSubtitle}
        primaryHref="/request-service"
        primaryLabel={t("requestService")}
        secondaryHref="/contact-us"
        secondaryLabel={t("contact")}
      />
    </>
  );
}
