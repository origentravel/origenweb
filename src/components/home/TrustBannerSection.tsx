import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import type { HomePageData } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TopographicPattern } from "@/components/ui/TopographicPattern";

interface TrustBannerSectionProps {
  locale: Locale;
  trustBanner: NonNullable<HomePageData["trustBanner"]>;
  whatsappNumber: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export function TrustBannerSection({
  locale,
  trustBanner,
  whatsappNumber,
  whatsappMessage,
  ctaLabel,
}: TrustBannerSectionProps) {
  const title = pickLocalized(trustBanner.title, locale);
  const description = pickLocalized(trustBanner.description, locale);
  const highlights = trustBanner.highlights ?? [];
  const waHref = buildWhatsAppUrl(whatsappNumber, whatsappMessage);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 md:pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-brand-forest px-7 py-12 text-brand-canvas shadow-lg md:px-14 md:py-16">
        <TopographicPattern className="opacity-[0.09]" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-sand/40 bg-brand-sand/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
              <ShieldCheck className="h-4 w-4" />
              <span>Origen Travel Colombia</span>
            </div>
            <h2 className="font-serif text-3xl leading-tight text-brand-canvas md:text-4xl">
              {title}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-brand-canvas/85">
              {description}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {highlights.length > 0 && (
              <ul className="space-y-3">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-brand-canvas/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-sand" />
                    <span>{pickLocalized(item, locale)}</span>
                  </li>
                ))}
              </ul>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-sand px-6 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-canvas hover:text-brand-forest"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
