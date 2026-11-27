import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import { SeedDivider } from "@/components/ui/SeedDivider";
import { TopographicPattern } from "@/components/ui/TopographicPattern";
import { SUSTAINABILITY_PAGE } from "@/content";
import { isValidLocale, pickLocalized, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";

  return {
    title: pickLocalized(
      SUSTABILITY_TITLE(locale),
      locale,
      pickLocalized(SUSTAINABILITY_PAGE.title, locale)
    ),
    description: pickLocalized(
      SUSTAINABILITY_PAGE.seo?.metaDescription,
      locale,
      pickLocalized(SUSTAINABILITY_PAGE.intro, locale)
    ),
  };
}

function SUSTABILITY_TITLE(locale: Locale) {
  return (
    SUSTAINABILITY_PAGE.seo?.metaTitle ?? {
      [locale]: pickLocalized(SUSTAINABILITY_PAGE.title, locale),
    }
  );
}

export default async function SustainabilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  const title = pickLocalized(SUSTAINABILITY_PAGE.title, locale);
  const intro = pickLocalized(SUSTAINABILITY_PAGE.intro, locale);

  return (
    <div className="pb-24 pt-24 md:pt-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl pt-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
            {dict.sustainability.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-brand-forest md:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-forest/80 md:text-lg">
            {intro}
          </p>
        </div>

        <div className="relative mt-10 aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-3xl border border-brand-sand/35 shadow-md">
          <BrandImage
            src={SUSTAINABILITY_PAGE.heroImage.src}
            alt={SUSTAINABILITY_PAGE.heroImage.alt || title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            spinnerSize="lg"
            className="object-cover"
          />
        </div>

        <SeedDivider className="my-14" />

        {/* Compromisos */}
        <div className="grid gap-10 md:grid-cols-2">
          {SUSTAINABILITY_PAGE.commitments.map((item, idx) => {
            const itemTitle = pickLocalized(item.title, locale);
            const itemDesc = pickLocalized(item.description, locale);
            const metric = pickLocalized(item.metricLabel, locale);

            return (
              <article
                key={idx}
                className="overflow-hidden rounded-3xl border border-brand-sand/35 bg-white/60 shadow-xs"
              >
                <div className="relative aspect-[16/10] w-full">
                  <BrandImage
                    src={item.image.src}
                    alt={item.image.alt || itemTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    spinnerSize="md"
                    className="object-cover"
                  />
                  {metric && (
                    <span className="absolute left-4 top-4 rounded-full bg-brand-forest/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-sand">
                      {metric}
                    </span>
                  )}
                </div>
                <div className="p-7">
                  <h2 className="font-serif text-2xl text-brand-forest">
                    {itemTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-forest/80 md:text-base">
                    {itemDesc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Huella de Carbono */}
        <section className="relative mt-14 overflow-hidden rounded-3xl bg-brand-forest px-8 py-12 text-brand-canvas md:px-14 md:py-14">
          <TopographicPattern className="opacity-[0.08]" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
                <Leaf className="h-4 w-4" />
                <span>{dict.sustainability.eyebrow}</span>
              </div>
              <h2 className="font-serif text-3xl text-brand-canvas">
                {pickLocalized(SUSTAINABILITY_PAGE.carbonFootprintTitle, locale)}
              </h2>
              <p className="text-base leading-relaxed text-brand-canvas/85">
                {pickLocalized(SUSTAINABILITY_PAGE.carbonFootprintNote, locale)}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/${locale}/contacto`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-brand-sand px-6 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-canvas hover:text-brand-forest"
              >
                <span>{dict.sustainability.ctaButton}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
