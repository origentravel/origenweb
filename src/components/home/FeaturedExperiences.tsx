import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Experience } from "@/content";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ExperienceCard } from "@/components/experiences/ExperienceCard";

interface FeaturedExperiencesProps {
  locale: Locale;
  dict: Dictionary;
  title: string;
  subtitle: string;
  experiences: Experience[];
}

export function FeaturedExperiences({
  locale,
  dict,
  title,
  subtitle,
  experiences,
}: FeaturedExperiencesProps) {
  return (
    <section className="border-y border-brand-sand/25 bg-white/40 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
              {dict.experiences.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-brand-forest md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-forest/75">
              {subtitle}
            </p>
          </div>

          <Link
            href={`/${locale}/experiencias`}
            className="group inline-flex items-center gap-2 self-start rounded-full border border-brand-forest/25 px-5 py-2.5 text-sm font-medium text-brand-forest transition hover:border-brand-sand hover:bg-brand-sand hover:text-brand-canvas md:self-auto"
          >
            <span>{dict.home.viewAllExperiences}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              locale={locale}
              dict={dict.experiences}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
