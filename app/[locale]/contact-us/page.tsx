import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { PageHero } from "@/components/PageChrome";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.contact.title,
    description: c.contact.description,
    path: "/contact-us",
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);
  const t = await getTranslations("common");

  return (
    <>
      <PageHero title={c.contact.title} lead={c.contact.lead} />
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-5">
            <div className="space-y-6 rounded-2xl border border-line bg-surface p-7">
              <div>
                <h2 className="text-sm font-semibold text-brand">
                  {t("address")}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {locale === "ar"
                    ? siteConfig.address.ar
                    : siteConfig.address.en}
                </p>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-brand">
                  {t("alaoula")}
                </h2>
                <p className="mt-2 text-sm text-muted" dir="ltr">
                  {siteConfig.phoneDisplay}
                </p>
                <a
                  href={siteConfig.alaoulaUrl}
                  className="mt-1 inline-block text-sm text-brand"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {siteConfig.alaoulaUrl.replace("https://", "")}
                </a>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-brand">
                  {t("musanda")}
                </h2>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 block text-sm text-muted hover:text-brand"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.musandaUrl}
                  className="mt-1 inline-block text-sm text-brand"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {siteConfig.musandaUrl.replace("https://", "")}
                </a>
              </div>
            </div>
          </FadeIn>
          <FadeIn className="lg:col-span-7" delay={0.08}>
            <ContactForm intent="contact" />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
