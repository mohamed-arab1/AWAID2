import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export function PageHero({
  title,
  lead,
  eyebrow,
}: {
  title: string;
  lead?: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div className="pointer-events-none absolute inset-0 brand-pattern" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {eyebrow ? (
          <p className="text-sm font-semibold text-brand">{eyebrow}</p>
        ) : null}
        <span className="accent-bar mt-3" />
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {lead ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {lead}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-3xl">
      <span className="accent-bar" />
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {lead ? (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: "/services" | "/our-story" | "/contact-us" | "/request-service" | `/services/${string}`;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-dark"
    >
      {children}
      <span aria-hidden>←</span>
    </Link>
  );
}
