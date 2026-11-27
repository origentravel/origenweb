import { Suspense } from "react";
import type { Metadata } from "next";
import { ExperienceCatalog } from "@/components/experiences/ExperienceCatalog";
import { SeedDivider } from "@/components/ui/SeedDivider";
import { DESTINATIONS, EXPERIENCES } from "@/content";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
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
    title: dict.experiences.title,
    description: dict.experiences.subtitle,
  };
}

export default async function ExperiencesPage({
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
          {dict.experiences.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-brand-forest md:text-5xl">
          {dict.experiences.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-forest/75 md:text-lg">
          {dict.experiences.subtitle}
        </p>
      </div>

      <SeedDivider className="my-10" />

      <Suspense
        fallback={
          <div className="rounded-2xl border border-brand-sand/30 bg-white/50 p-12 text-center text-sm text-brand-forest/65">
            ...
          </div>
        }
      >
        <ExperienceCatalog
          locale={locale}
          dict={dict.experiences}
          experiences={EXPERIENCES}
          destinations={DESTINATIONS}
        />
      </Suspense>
    </div>
  );
}
