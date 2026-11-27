import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { DESTINATIONS, HOME_PAGE, SITE_SETTINGS } from "@/content";
import {
  isValidLocale,
  locales,
  pickLocalized,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";

  const title = pickLocalized(
    SITE_SETTINGS.seo?.metaTitle,
    locale,
    SITE_SETTINGS.brandName
  );
  const description = pickLocalized(SITE_SETTINGS.seo?.metaDescription, locale);
  const ogImage = SITE_SETTINGS.seo?.ogImage?.src || "/images/hero-cocora.jpg";

  return {
    title: {
      default: title,
      template: `%s | ${SITE_SETTINGS.brandName}`,
    },
    description,
    alternates: {
      languages: {
        es: "/es",
        en: "/en",
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "en" ? "en_US" : "es_CO",
      images: [{ url: ogImage }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const defaultWaMessage = pickLocalized(
    SITE_SETTINGS.whatsappDefaultMessage,
    locale
  );
  const manifestoQuote = pickLocalized(HOME_PAGE.essenceManifesto, locale);

  return (
    <div className="flex min-h-screen flex-col bg-brand-canvas text-brand-forest">
      <Navbar
        locale={locale}
        dict={dict.nav}
        brandName={SITE_SETTINGS.brandName}
        whatsappNumber={SITE_SETTINGS.whatsappNumber}
        whatsappDefaultMessage={defaultWaMessage}
        phone={SITE_SETTINGS.phone}
      />

      <main className="flex-1">{children}</main>

      <Footer
        locale={locale}
        dict={dict}
        settings={SITE_SETTINGS}
        destinations={DESTINATIONS}
        manifestoQuote={manifestoQuote}
      />

      <WhatsAppFloatingButton
        phone={SITE_SETTINGS.whatsappNumber}
        message={defaultWaMessage}
        label={dict.whatsappFloatingLabel}
      />
    </div>
  );
}
