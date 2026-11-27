import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { formatExperiencePrice } from "@/components/experiences/ExperienceCard";
import { ItineraryAccordion } from "@/components/experiences/ItineraryAccordion";
import { BrandImage } from "@/components/ui/BrandImage";
import { SeedDivider } from "@/components/ui/SeedDivider";
import {
  getAllExperienceSlugs,
  getExperienceBySlug,
  SITE_SETTINGS,
} from "@/content";
import {
  isValidLocale,
  locales,
  pickLocalized,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  buildExperienceWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export function generateStaticParams() {
  const slugs = getAllExperienceSlugs();
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    return { title: "Experiencia" };
  }

  const title = pickLocalized(
    experience.seo?.metaTitle,
    locale,
    pickLocalized(experience.title, locale)
  );
  const description = pickLocalized(
    experience.seo?.metaDescription,
    locale,
    pickLocalized(experience.summary, locale)
  );
  const ogImage = experience.seo?.ogImage?.src || experience.coverImage.src;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: ogImage }],
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  const experience = getExperienceBySlug(slug);
  if (!experience) {
    notFound();
  }

  const title = pickLocalized(experience.title, locale);
  const summary = pickLocalized(experience.summary, locale);
  const duration = pickLocalized(experience.durationLabel, locale);
  const audience = pickLocalized(experience.audienceFocus, locale);
  const destinationName = pickLocalized(experience.destination.name, locale);
  const recommendations = pickLocalized(experience.recommendations, locale);
  const priceLabel = formatExperiencePrice(
    experience.priceFrom,
    experience.currency,
    dict.experiences,
    locale
  );
  const immersion =
    dict.experiences.immersionLevels[experience.immersionLevel] ||
    experience.immersionLevel;

  const customWaMsg = pickLocalized(experience.whatsappCustomMessage, locale);
  const waMessage = buildExperienceWhatsAppMessage(title, locale, customWaMsg);
  const waHref = buildWhatsAppUrl(SITE_SETTINGS.whatsappNumber, waMessage);

  const gallery = experience.gallery ?? [];
  const itinerary = experience.itinerary ?? [];
  const included = experience.included ?? [];
  const notIncluded = experience.notIncluded ?? [];

  return (
    <article className="pb-24 pt-24 md:pt-28">
      {/* Cabecera del Plan */}
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Link
          href={`/${locale}/experiencias`}
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest/75 transition hover:text-brand-sand"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{dict.experiences.detail.backToCatalog}</span>
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
              {destinationName && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {destinationName}
                </span>
              )}
              {audience && <span>· {audience}</span>}
            </div>

            <h1 className="mt-3 font-serif text-4xl leading-tight text-brand-forest md:text-5xl">
              {title}
            </h1>
          </div>

          <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
            {duration && (
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-sand/40 bg-white/60 px-4 py-2 text-xs font-medium text-brand-forest">
                <Clock className="h-4 w-4 text-brand-sand" />
                <span>{duration}</span>
              </div>
            )}
            {immersion && (
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-sand/40 bg-white/60 px-4 py-2 text-xs font-medium text-brand-forest">
                <Sparkles className="h-4 w-4 text-brand-sand" />
                <span>
                  {dict.experiences.immersionLabel}: {immersion}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Imagen principal */}
        <div className="relative mt-8 aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-3xl border border-brand-sand/35 shadow-md">
          <BrandImage
            src={experience.coverImage.src}
            alt={experience.coverImage.alt || title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            spinnerSize="lg"
            className="object-cover"
          />
        </div>
      </div>

      {/* Cuerpo principal + Tarjeta de Reserva Sticky */}
      <div className="mx-auto mt-14 grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {/* Resumen */}
          <section>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
              {dict.experiences.detail.overview}
            </p>
            <p className="mt-3 text-base leading-relaxed text-brand-forest/85 md:text-lg">
              {summary}
            </p>
          </section>

          <SeedDivider className="my-8" />

          {/* Itinerario día a día */}
          {itinerary.length > 0 && (
            <section>
              <h2 className="font-serif text-3xl text-brand-forest">
                {dict.experiences.detail.itineraryTitle}
              </h2>
              <div className="mt-6">
                <ItineraryAccordion
                  locale={locale}
                  dayPrefix={dict.experiences.detail.dayPrefix}
                  items={itinerary}
                />
              </div>
            </section>
          )}

          {/* Qué incluye / No incluye */}
          {(included.length > 0 || notIncluded.length > 0) && (
            <section className="grid gap-6 md:grid-cols-2">
              {included.length > 0 && (
                <div className="rounded-2xl border border-brand-sand/35 bg-white/60 p-6">
                  <h3 className="font-serif text-2xl text-brand-forest">
                    {dict.experiences.detail.includedTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {included.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-brand-forest/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-sand" />
                        <span>{pickLocalized(item, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {notIncluded.length > 0 && (
                <div className="rounded-2xl border border-brand-sand/25 bg-white/40 p-6">
                  <h3 className="font-serif text-2xl text-brand-forest">
                    {dict.experiences.detail.notIncludedTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {notIncluded.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-brand-forest/75"
                      >
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-brand-forest/45" />
                        <span>{pickLocalized(item, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Recomendaciones */}
          {recommendations && (
            <section className="rounded-2xl border border-brand-sand/35 bg-brand-forest/5 p-6">
              <h3 className="font-serif text-2xl text-brand-forest">
                {dict.experiences.detail.recommendationsTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-forest/80 md:text-base">
                {recommendations}
              </p>
            </section>
          )}

          {/* Galería */}
          {gallery.length > 0 && (
            <section>
              <h2 className="font-serif text-3xl text-brand-forest">
                {dict.experiences.detail.galleryTitle}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-sand/30"
                  >
                    <BrandImage
                      src={img.src}
                      alt={img.alt || `${title} - ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      spinnerSize="md"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Tarjeta Sticky de Reserva / WhatsApp */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl border border-brand-sand/40 bg-brand-forest p-7 text-brand-canvas shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
              {dict.experiences.detail.bookingCardEyebrow}
            </p>
            <p className="mt-3 font-serif text-3xl text-brand-canvas">
              {priceLabel}
            </p>

            {duration && (
              <p className="mt-2 text-sm text-brand-canvas/80">{duration}</p>
            )}

            <p className="mt-5 border-t border-brand-canvas/15 pt-5 text-sm leading-relaxed text-brand-canvas/80">
              {dict.experiences.detail.bookingCardNote}
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-sand px-6 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-canvas hover:text-brand-forest"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{dict.experiences.detail.reserveWhatsapp}</span>
              </a>

              <Link
                href={`/${locale}/contacto`}
                className="flex w-full items-center justify-center rounded-full border border-brand-canvas/30 px-6 py-3 text-sm font-medium text-brand-canvas transition hover:border-brand-sand hover:text-brand-sand"
              >
                {dict.experiences.detail.customInquiry}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
