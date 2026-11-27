import { Star } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import type { Testimonial } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface TestimonialsSectionProps {
  locale: Locale;
  dict: Dictionary["home"];
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  locale,
  dict,
  testimonials,
}: TestimonialsSectionProps) {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 md:pb-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
          {dict.testimonialsEyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl text-brand-forest md:text-4xl">
          {dict.testimonialsTitle}
        </h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => {
          const rating = Math.min(5, Math.max(1, item.rating ?? 5));
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-brand-sand/30 bg-white/60 p-7"
            >
              <div>
                <div className="flex gap-1 text-brand-sand">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-sand" />
                  ))}
                </div>
                <p className="mt-4 font-serif text-lg italic leading-relaxed text-brand-forest">
                  “{pickLocalized(item.quote, locale)}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-brand-sand/20 pt-4">
                {item.avatar && (
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-brand-sand/40">
                    <BrandImage
                      src={item.avatar.src}
                      alt={item.travelerName}
                      fill
                      sizes="40px"
                      spinnerSize="sm"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-brand-forest">
                    {item.travelerName}
                  </p>
                  <p className="text-xs text-brand-forest/70">
                    {[
                      item.originCountry,
                      item.experienceTitle
                        ? pickLocalized(item.experienceTitle, locale)
                        : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
