import { EssencePillars } from "@/components/home/EssencePillars";
import { FeaturedExperiences } from "@/components/home/FeaturedExperiences";
import { HeroSection } from "@/components/home/HeroSection";
import { PartnersStrip } from "@/components/home/PartnersStrip";
import { PurposeSection } from "@/components/home/PurposeSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TrustBannerSection } from "@/components/home/TrustBannerSection";
import {
  getFeaturedExperiences,
  HOME_PAGE,
  PARTNERS,
  SITE_SETTINGS,
  TESTIMONIALS,
} from "@/content";
import { isValidLocale, pickLocalized, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  const experiences = getFeaturedExperiences();
  const defaultWaMessage = pickLocalized(
    SITE_SETTINGS.whatsappDefaultMessage,
    locale
  );

  return (
    <>
      <HeroSection locale={locale} hero={HOME_PAGE.hero} />

      <EssencePillars
        locale={locale}
        title={pickLocalized(HOME_PAGE.essenceSectionTitle, locale)}
        manifesto={pickLocalized(HOME_PAGE.essenceManifesto, locale)}
        pillars={HOME_PAGE.essencePillars}
      />

      <FeaturedExperiences
        locale={locale}
        dict={dict}
        title={pickLocalized(HOME_PAGE.featuredTitle, locale)}
        subtitle={pickLocalized(HOME_PAGE.featuredSubtitle, locale)}
        experiences={experiences}
      />

      <PurposeSection
        locale={locale}
        dict={dict.home}
        purpose={HOME_PAGE.purposeSection}
      />

      {HOME_PAGE.trustBanner && (
        <TrustBannerSection
          locale={locale}
          trustBanner={HOME_PAGE.trustBanner}
          whatsappNumber={SITE_SETTINGS.whatsappNumber}
          whatsappMessage={defaultWaMessage}
          ctaLabel={dict.nav.whatsappDirect}
        />
      )}

      <TestimonialsSection
        locale={locale}
        dict={dict.home}
        testimonials={TESTIMONIALS}
      />

      <PartnersStrip dict={dict.home} partners={PARTNERS} />
    </>
  );
}
