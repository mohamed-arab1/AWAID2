import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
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
    title: c.whyUs.title,
    description: c.whyUs.description,
    path: "/why-us",
  });
}

export default async function WhyUsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.whyUs.title} lead={c.whyUs.lead} />
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {c.whyUs.items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.05}>
              <article className="h-full rounded-2xl border border-line bg-paper p-6">
                <div className="mb-4 h-1 w-10 rounded-full bg-brand" />
                <h2 className="text-lg font-bold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
      <CTABand
        title={c.home.ctaTitle}
        primaryHref="/request-service"
        primaryLabel={locale === "ar" ? "اطلب الخدمة" : "Request service"}
      />
    </>
  );
}
