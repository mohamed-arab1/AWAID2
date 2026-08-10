import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageChrome";
import { FadeIn } from "@/components/FadeIn";
import { CTABand } from "@/components/CTABand";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.services.title,
    description: c.services.description,
    path: "/services",
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);
  const t = await getTranslations("nav");

  return (
    <>
      <PageHero title={c.services.title} lead={c.services.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 max-w-3xl text-base text-muted">{c.services.description}</p>
          <div className="grid gap-6 md:grid-cols-2">
            {c.services.items.map((s, i) => (
              <FadeIn key={s.slug} delay={i * 0.05}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition hover:border-brand"
                >
                  <span className="font-mono text-sm font-bold text-brand">
                    {s.number}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-ink group-hover:text-brand">
                    {s.title}
                  </h2>
                  {s.company ? (
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted">
                      {s.company}
                    </p>
                  ) : null}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {s.summary}
                  </p>
                  <span className="mt-5 text-sm font-semibold text-brand">
                    {t("learnMore")} →
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <CTABand
        title={c.home.ctaTitle}
        primaryHref="/request-service"
        primaryLabel={t("requestService")}
      />
    </>
  );
}
