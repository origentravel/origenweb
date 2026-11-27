import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import type { HomePageData } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface PurposeSectionProps {
  locale: Locale;
  dict: Dictionary["home"];
  purpose: HomePageData["purposeSection"];
}

export function PurposeSection({
  locale,
  dict,
  purpose,
}: PurposeSectionProps) {
  const title = pickLocalized(purpose.title, locale);
  const quote = pickLocalized(purpose.quote, locale);
  const story = pickLocalized(purpose.story, locale);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-brand-sand/30 shadow-md">
            <BrandImage
              src={purpose.image.src}
              alt={purpose.image.alt || title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-3xl border border-brand-sand/40"
          />
        </div>

        <div className="space-y-6 lg:col-span-6 lg:pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
            {dict.learnMorePurpose}
          </p>
          <h2 className="font-serif text-3xl leading-tight text-brand-forest md:text-4xl">
            {title}
          </h2>
          {quote && (
            <blockquote className="border-l-2 border-brand-sand pl-5 font-serif text-lg italic text-brand-forest/90">
              {quote}
            </blockquote>
          )}
          <p className="text-base leading-relaxed text-brand-forest/80">
            {story}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/${locale}/sostenibilidad`}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-forest px-6 py-3 text-sm font-medium text-brand-canvas transition hover:bg-brand-sand"
            >
              <span>{dict.discoverSustainability}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/nosotros`}
              className="inline-flex items-center rounded-full border border-brand-forest/25 px-6 py-3 text-sm font-medium text-brand-forest transition hover:border-brand-sand hover:bg-brand-sand/15"
            >
              {dict.meetTeam}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
