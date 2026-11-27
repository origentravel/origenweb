import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import type { HomePageData } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";

interface HeroSectionProps {
  locale: Locale;
  hero: HomePageData["hero"];
}

function renderHeadline(headline: string, emphasis?: string) {
  if (!emphasis || !headline.includes(emphasis)) {
    return headline;
  }
  const index = headline.indexOf(emphasis);
  const before = headline.slice(0, index);
  const after = headline.slice(index + emphasis.length);

  return (
    <>
      {before}
      <em className="italic font-normal text-brand-sand">{emphasis}</em>
      {after}
    </>
  );
}

export function HeroSection({ locale, hero }: HeroSectionProps) {
  const eyebrow = pickLocalized(hero.eyebrow, locale);
  const headline = pickLocalized(hero.headline, locale);
  const emphasis = pickLocalized(hero.headlineEmphasis, locale);
  const subtitle = pickLocalized(hero.subtitle, locale);
  const ctaLabel = pickLocalized(hero.ctaLabel, locale);
  const rawHref = hero.ctaHref || "/experiencias";
  const ctaHref = rawHref.startsWith("http")
    ? rawHref
    : `/${locale}${rawHref.startsWith("/") ? rawHref : `/${rawHref}`}`;

  const imageUrl = hero.bannerImage.src;
  const imageAlt = hero.bannerImage.alt || headline;

  return (
    <section className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-brand-forest text-brand-canvas">
      {hero.mediaType === "video" && hero.videoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={imageUrl}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={hero.videoUrl} />
        </video>
      ) : (
        <BrandImage
          src={imageUrl}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          spinnerSize="lg"
          loaderBgClassName="bg-brand-forest"
          className="object-cover object-center"
        />
      )}

      {/* Degradado lateral en Verde Bosque para legibilidad editorial */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-forest/90 via-brand-forest/65 to-brand-forest/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-forest/60 via-transparent to-brand-forest/35"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pt-36">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
              {eyebrow}
            </p>
          )}

          <h1 className="font-serif text-4xl leading-[1.12] tracking-tight text-brand-canvas sm:text-5xl md:text-6xl">
            {renderHeadline(headline, emphasis)}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-canvas/90 md:text-lg">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-3 rounded-full bg-brand-sand px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-brand-canvas shadow-md transition hover:bg-brand-canvas hover:text-brand-forest"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
