import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import type { Experience } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface ExperienceCardProps {
  experience: Experience;
  locale: Locale;
  dict: Dictionary["experiences"];
}

export function formatExperiencePrice(
  priceFrom: number | null | undefined,
  currency: "COP" | "USD" | null | undefined,
  dict: Dictionary["experiences"],
  locale: Locale
): string {
  if (!priceFrom || priceFrom <= 0) {
    return dict.tailorMadePrice;
  }
  const activeCurrency = currency || "COP";
  const formatted = new Intl.NumberFormat(locale === "en" ? "en-US" : "es-CO", {
    style: "currency",
    currency: activeCurrency,
    maximumFractionDigits: 0,
  }).format(priceFrom);

  return `${dict.priceFromLabel} ${formatted} ${activeCurrency}`;
}

export function ExperienceCard({
  experience,
  locale,
  dict,
}: ExperienceCardProps) {
  const title = pickLocalized(experience.title, locale);
  const summary = pickLocalized(experience.summary, locale);
  const duration = pickLocalized(experience.durationLabel, locale);
  const destinationName = pickLocalized(experience.destination.name, locale);
  const audience = pickLocalized(experience.audienceFocus, locale);
  const priceLabel = formatExperiencePrice(
    experience.priceFrom,
    experience.currency,
    dict,
    locale
  );
  const immersion =
    dict.immersionLevels[experience.immersionLevel] ||
    experience.immersionLevel;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-sand/30 bg-brand-canvas shadow-xs transition hover:-translate-y-1 hover:border-brand-sand hover:shadow-md">
      <Link
        href={`/${locale}/experiencias/${experience.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-brand-forest/10"
      >
        <BrandImage
          src={experience.coverImage.src}
          alt={experience.coverImage.alt || title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {destinationName && (
          <span className="absolute left-4 top-4 rounded-full bg-brand-forest/85 px-3 py-1 text-xs font-medium text-brand-canvas backdrop-blur-xs">
            {destinationName}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-brand-forest/70">
            {duration && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-sand" />
                {duration}
              </span>
            )}
            {immersion && (
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand-sand" />
                {dict.immersionLabel}: {immersion}
              </span>
            )}
          </div>

          <Link href={`/${locale}/experiencias/${experience.slug}`}>
            <h3 className="mt-3 font-serif text-2xl leading-snug text-brand-forest transition group-hover:text-brand-sand">
              {title}
            </h3>
          </Link>

          {audience && (
            <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-brand-sand">
              {audience}
            </p>
          )}

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-brand-forest/75">
            {summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-brand-sand/25 pt-4">
          <span className="text-sm font-semibold text-brand-forest">
            {priceLabel}
          </span>
          <Link
            href={`/${locale}/experiencias/${experience.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-sand transition hover:text-brand-forest"
          >
            <span>{dict.viewPlan}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
