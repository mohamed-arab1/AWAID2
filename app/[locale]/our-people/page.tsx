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
    title: c.team.title,
    description: c.team.description,
    path: "/our-people",
  });
}

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.team.title} lead={c.team.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={c.team.leadersTitle} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {c.team.leaders.map((leader, i) => (
              <FadeIn key={leader.name} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-paper p-6">
                  <p className="text-sm font-semibold text-brand">{leader.role}</p>
                  <h2 className="mt-2 text-xl font-bold text-ink">{leader.name}</h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {leader.bio}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={c.team.specialtiesTitle}
            lead={c.team.teamBlurb}
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.team.specialties.map((s, i) => (
              <FadeIn key={s} delay={i * 0.04}>
                <li className="rounded-xl border border-line bg-paper px-5 py-4 text-sm font-medium text-ink">
                  <span className="me-2 text-brand">▪</span>
                  {s}
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
