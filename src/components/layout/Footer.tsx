import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Destination, SiteSettings } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { TopographicPattern } from "@/components/ui/TopographicPattern";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
  destinations: Destination[];
  manifestoQuote: string;
}

export function Footer({
  locale,
  dict,
  settings,
  destinations,
  manifestoQuote,
}: FooterProps) {
  const defaultWaMsg = pickLocalized(settings.whatsappDefaultMessage, locale);
  const waHref = buildWhatsAppUrl(settings.whatsappNumber, defaultWaMsg);
  const childNotice = pickLocalized(
    settings.legalInfo.childProtectionNotice,
    locale
  );

  return (
    <footer className="relative overflow-hidden bg-brand-forest text-brand-canvas">
      <TopographicPattern className="opacity-[0.07]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Marca & Manifiesto */}
          <div className="space-y-5">
            <BrandLogo
              variant="negativo"
              alt={settings.brandName}
              className="h-12 w-auto min-w-[100px]"
            />
            <p className="text-sm leading-relaxed text-brand-canvas/80">
              {manifestoQuote}
            </p>
          </div>

          {/* Columna 2: Navegación y Destinos */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
                {dict.footer.navigationTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-canvas/85">
                <li>
                  <Link href={`/${locale}`} className="hover:text-brand-sand">
                    {dict.nav.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/experiencias`}
                    className="hover:text-brand-sand"
                  >
                    {dict.nav.experiences}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/destinos`}
                    className="hover:text-brand-sand"
                  >
                    {dict.nav.destinations}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/sostenibilidad`}
                    className="hover:text-brand-sand"
                  >
                    {dict.nav.sustainability}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/nosotros`}
                    className="hover:text-brand-sand"
                  >
                    {dict.nav.about}
                  </Link>
                </li>
              </ul>
            </div>

            {destinations.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
                  {dict.footer.destinationsTitle}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-brand-canvas/75">
                  {destinations.slice(0, 4).map((dest) => (
                    <li key={dest.id}>
                      <Link
                        href={`/${locale}/experiencias?destino=${dest.slug}`}
                        className="hover:text-brand-sand"
                      >
                        {pickLocalized(dest.name, locale)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Columna 3: Información Legal Colombia */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
              {dict.footer.legalTitle}
            </h3>
            <div className="space-y-2 text-sm text-brand-canvas/85">
              <p className="font-medium text-brand-canvas">
                {settings.legalInfo.businessName}
              </p>
              <p>
                {dict.footer.rntLabel}:{" "}
                <span className="font-semibold text-brand-canvas">
                  {settings.legalInfo.rnt}
                </span>
              </p>
              <p>
                {dict.footer.nitLabel}:{" "}
                <span className="font-semibold text-brand-canvas">
                  {settings.legalInfo.nit}
                </span>
              </p>
              <p>
                <Link
                  href={`/${locale}/sostenibilidad`}
                  className="underline decoration-brand-sand/50 underline-offset-4 hover:text-brand-sand"
                >
                  {dict.footer.sustainabilityPolicy}
                </Link>
              </p>
              {settings.legalInfo.sustainabilityPolicyUrl && (
                <p>
                  <a
                    href={settings.legalInfo.sustainabilityPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs underline decoration-brand-sand/50 underline-offset-4 hover:text-brand-sand"
                  >
                    PDF Oficial
                  </a>
                </p>
              )}
            </div>
            <p className="text-xs leading-relaxed text-brand-canvas/65">
              {childNotice}
            </p>
          </div>

          {/* Columna 4: Contacto Directo y Redes */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
              {dict.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-brand-canvas/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-sand" />
                <span>{settings.addressArmenia}</span>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-brand-sand"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-sand" />
                  <span>{settings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2.5 break-all hover:text-brand-sand"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-sand" />
                  <span>{settings.email}</span>
                </a>
              </li>
              {settings.socialLinks.map((social) => (
                <li key={social.url}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-brand-sand"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0 text-brand-sand" />
                    <span>{social.handle || social.platform}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-canvas/15 pt-6 text-xs text-brand-canvas/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.legalInfo.businessName}.{" "}
            {dict.footer.rightsReserved}
          </p>
          <p>{settings.addressArmenia}</p>
        </div>
      </div>
    </footer>
  );
}
