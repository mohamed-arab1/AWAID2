import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/PageChrome";
import { FadeIn } from "@/components/FadeIn";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale as Locale);
  return pageMetadata(locale as Locale, {
    title: c.partners.title,
    description: c.partners.description,
    path: "/our-partners",
  });
}

function PartnerGrid({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((name, i) => (
          <FadeIn key={name} delay={i * 0.03}>
            <li className="flex min-h-20 items-center justify-center rounded-xl border border-line bg-paper px-4 py-5 text-center text-sm font-semibold text-ink-soft">
              {name}
            </li>
          </FadeIn>
        ))}
      </ul>
    </div>
  );
}

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.partners.title} lead={c.partners.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title={c.partners.title} lead={c.partners.description} />
          </FadeIn>
          <PartnerGrid title={c.partners.banksTitle} items={c.partners.banks} />
          <PartnerGrid title={c.partners.financeTitle} items={c.partners.finance} />
          <PartnerGrid title={c.partners.otherTitle} items={c.partners.other} />
        </div>
      </section>
    </>
  );
}
