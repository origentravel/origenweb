import { Compass, Heart, Leaf, MapPin, Sparkles, Sprout } from "lucide-react";
import type { EssencePillar } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import { SeedDivider } from "@/components/ui/SeedDivider";

interface EssencePillarsProps {
  locale: Locale;
  title: string;
  manifesto: string;
  pillars: EssencePillar[];
}

const ICONS = {
  leaf: Leaf,
  sprout: Sprout,
  heart: Heart,
  compass: Compass,
  mapPin: MapPin,
  sparkles: Sparkles,
};

export function EssencePillars({
  locale,
  title,
  manifesto,
  pillars,
}: EssencePillarsProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
          {title}
        </p>
        <h2 className="mt-4 font-serif text-3xl leading-snug text-brand-forest md:text-4xl">
          {manifesto}
        </h2>
      </div>

      <SeedDivider className="my-12" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.slice(0, 6).map((pillar, idx) => {
          const IconComponent = ICONS[pillar.iconName] || Sprout;
          return (
            <article
              key={`${pickLocalized(pillar.title, locale)}-${idx}`}
              className="rounded-2xl border border-brand-sand/30 bg-white/55 p-7 transition hover:border-brand-sand hover:shadow-sm"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-forest/5 text-brand-sand ring-1 ring-brand-sand/30">
                <IconComponent className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-xl text-brand-forest">
                {pickLocalized(pillar.title, locale)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-forest/75">
                {pickLocalized(pillar.description, locale)}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
