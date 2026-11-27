import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import { SeedDivider } from "@/components/ui/SeedDivider";
import { ABOUT_PAGE } from "@/content";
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
      ABOUT_PAGE.seo?.metaTitle,
      locale,
      pickLocalized(ABOUT_PAGE.title, locale)
    ),
    description: pickLocalized(
      ABOUT_PAGE.seo?.metaDescription,
      locale,
      pickLocalized(ABOUT_PAGE.story, locale)
    ),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  const title = pickLocalized(ABOUT_PAGE.title, locale);
  const manifesto = pickLocalized(ABOUT_PAGE.manifesto, locale);
  const story = pickLocalized(ABOUT_PAGE.story, locale);

  return (
    <div className="pb-24 pt-24 md:pt-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl pt-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
            {dict.about.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-brand-forest md:text-5xl">
            {title}
          </h1>
          <blockquote className="mt-6 font-serif text-xl italic leading-relaxed text-brand-sand">
            “{manifesto}”
          </blockquote>
          <p className="mt-6 text-base leading-relaxed text-brand-forest/80 md:text-lg">
            {story}
          </p>
        </div>

        <div className="relative mt-10 aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-3xl border border-brand-sand/35 shadow-md">
          <BrandImage
            src={ABOUT_PAGE.heroImage.src}
            alt={ABOUT_PAGE.heroImage.alt || title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            spinnerSize="lg"
            className="object-cover"
          />
        </div>

        <SeedDivider className="my-14" />

        {/* Equipo Directivo */}
        <section>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl text-brand-forest md:text-4xl">
              {dict.about.teamTitle}
            </h2>
            <p className="mt-3 text-base text-brand-forest/75">
              {dict.about.teamSubtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {ABOUT_PAGE.founders.map((person, idx) => (
              <article
                key={`${person.name}-${idx}`}
                className="overflow-hidden rounded-3xl border border-brand-sand/35 bg-white/60 shadow-xs"
              >
                <div className="relative aspect-[16/10] w-full">
                  <BrandImage
                    src={person.photo.src}
                    alt={person.photo.alt || person.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    spinnerSize="md"
                    className="object-cover"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
                    {pickLocalized(person.role, locale)}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-brand-forest">
                    {person.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-forest/80 md:text-base">
                    {pickLocalized(person.bio, locale)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href={`/${locale}/contacto`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-forest px-7 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-sand"
            >
              <span>{dict.about.ctaButton}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
