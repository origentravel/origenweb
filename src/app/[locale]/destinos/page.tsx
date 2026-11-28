import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import { SeedDivider } from "@/components/ui/SeedDivider";
import { DESTINATIONS } from "@/content";
import { isValidLocale, pickLocalized, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  return {
    title: dict.destinations.title,
    description: dict.destinations.subtitle,
  };
}

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pt-36">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
          {dict.destinations.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-brand-forest md:text-5xl">
          {dict.destinations.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-forest/75 md:text-lg">
          {dict.destinations.subtitle}
        </p>
      </div>

      <SeedDivider className="my-10" />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((dest) => {
          const name = pickLocalized(dest.name, locale);
          const tagline = pickLocalized(dest.tagline, locale);
          const description = pickLocalized(dest.shortDescription, locale);
          const regionLabel =
            dict.destinations.regions[dest.region] || dest.region;

          return (
            <article
              key={dest.id}
              id={dest.slug}
              className="group flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-brand-sand/30 bg-white/60 shadow-xs transition hover:-translate-y-1 hover:border-brand-sand hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <BrandImage
                  src={dest.heroImage.src}
                  alt={dest.heroImage.alt || name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-brand-forest/85 px-3 py-1 text-xs font-medium text-brand-canvas">
                  <MapPin className="h-3 w-3 text-brand-sand" />
                  {regionLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-serif text-2xl text-brand-forest">
                    {name}
                  </h2>
                  {tagline && (
                    <p className="mt-1.5 text-sm font-medium italic text-brand-sand">
                      {tagline}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-brand-forest/80">
                    {description}
                  </p>
                </div>

                <div className="mt-6 border-t border-brand-sand/20 pt-4">
                  <Link
                    href={`/${locale}/experiencias?destino=${dest.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest transition hover:text-brand-sand"
                  >
                    <span>{dict.destinations.exploreExperiences}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
