import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageChrome";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.request.title,
    description: c.request.description,
    path: "/request-service",
  });
}

export default async function RequestPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.request.title} lead={c.request.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <ContactForm intent="request" />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
