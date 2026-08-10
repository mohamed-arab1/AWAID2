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
    title: c.story.title,
    description: c.story.description,
    path: "/our-story",
  });
}

export default async function StoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getContent(locale as Locale);

  return (
    <>
      <PageHero title={c.story.title} lead={c.story.lead} />
      <section className="section-pad">
        <div className="mx-auto max-w-3xl space-y-5 px-4 sm:px-6 lg:px-8">
          {c.story.paragraphs.map((p, i) => (
            <FadeIn key={i}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {p}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <FadeIn>
            <article className="h-full rounded-2xl border border-line bg-paper p-8">
              <h2 className="text-xl font-bold text-ink">{c.story.visionTitle}</h2>
              <p className="mt-4 leading-relaxed text-muted">{c.story.vision}</p>
            </article>
          </FadeIn>
          <FadeIn delay={0.08}>
            <article className="h-full rounded-2xl border border-line bg-paper p-8">
              <h2 className="text-xl font-bold text-ink">{c.story.missionTitle}</h2>
              <p className="mt-4 leading-relaxed text-muted">{c.story.mission}</p>
            </article>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={c.story.valuesTitle} lead={c.story.valuesLead} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.story.values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.05}>
                <article className="rounded-2xl border border-line p-6">
                  <h3 className="font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted">{v.body}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
