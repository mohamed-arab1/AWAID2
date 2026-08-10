import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/PageChrome";
import { FadeIn } from "@/components/FadeIn";
import { CTABand } from "@/components/CTABand";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.khair.title,
    description: c.khair.description,
    path: "/awaed-khair",
  });
}

export default async function KhairPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.khair.title} lead={c.khair.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {c.khair.body}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={c.khair.pillarsTitle} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.khair.pillars.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.05}>
                <article className="h-full rounded-2xl border border-line bg-paper p-6">
                  <div className="mb-3 h-1 w-8 rounded-full bg-brand" />
                  <h2 className="text-lg font-bold text-ink">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.body}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={c.khair.partnersTitle} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {c.khair.partners.map((p, i) => (
              <FadeIn key={p} delay={i * 0.04}>
                <li className="rounded-xl border border-line bg-surface px-5 py-4 text-sm font-medium text-ink">
                  {p}
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      <CTABand
        title={
          locale === "ar"
            ? "كن جزءًا من الأثر الإيجابي"
            : "Be part of the positive impact"
        }
        primaryHref="/contact-us"
        primaryLabel={locale === "ar" ? "تواصل معنا" : "Contact us"}
      />
    </>
  );
}
