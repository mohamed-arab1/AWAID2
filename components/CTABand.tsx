import { Link } from "@/i18n/navigation";

type CTAProps = {
  title: string;
  subtitle?: string;
  primaryHref: "/request-service" | "/contact-us" | "/services";
  primaryLabel: string;
  secondaryHref?: "/services" | "/contact-us" | "/our-story";
  secondaryLabel?: string;
};

export function CTABand({
  title,
  subtitle,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CTAProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 brand-pattern opacity-40" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <span className="accent-bar mb-4" />
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-3 text-base text-white/70 sm:text-lg">{subtitle}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="inline-flex rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="inline-flex rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand hover:text-brand"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
