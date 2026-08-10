import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageChrome";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.legal.cookiesTitle,
    description: c.legal.cookiesBody[0],
    path: "/cookies",
  });
}

export default async function CookiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.legal.cookiesTitle} />
      <section className="section-pad">
        <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
          {c.legal.cookiesBody.map((p, i) => (
            <p key={i} className="leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
