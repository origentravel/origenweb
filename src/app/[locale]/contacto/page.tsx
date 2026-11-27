import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { SeedDivider } from "@/components/ui/SeedDivider";
import { TopographicPattern } from "@/components/ui/TopographicPattern";
import { SITE_SETTINGS } from "@/content";
import { isValidLocale, pickLocalized, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  return {
    title: dict.contact.title,
    description: dict.contact.subtitle,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "es";
  const dict = getDictionary(locale);

  const defaultWaMsg = pickLocalized(
    SITE_SETTINGS.whatsappDefaultMessage,
    locale
  );
  const waHref = buildWhatsAppUrl(SITE_SETTINGS.whatsappNumber, defaultWaMsg);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10 md:pt-36">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
          {dict.contact.eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-brand-forest md:text-5xl">
          {dict.contact.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-forest/75 md:text-lg">
          {dict.contact.subtitle}
        </p>
      </div>

      <SeedDivider className="my-10" />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm
            dict={dict.contact.form}
            whatsappNumber={SITE_SETTINGS.whatsappNumber}
          />
        </div>

        <aside className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl bg-brand-forest p-8 text-brand-canvas shadow-lg md:p-10">
            <TopographicPattern className="opacity-[0.08]" />
            <div className="relative z-10 space-y-6">
              <div>
                <h2 className="font-serif text-3xl text-brand-canvas">
                  {dict.contact.directTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-canvas/80">
                  {dict.contact.directSubtitle}
                </p>
              </div>

              <ul className="space-y-4 border-t border-brand-canvas/15 pt-6 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-sand" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-brand-sand">
                      {dict.contact.officeLabel}
                    </p>
                    <p className="mt-0.5 text-brand-canvas/90">
                      {SITE_SETTINGS.addressArmenia}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-sand" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-brand-sand">
                      {dict.contact.whatsappLabel}
                    </p>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-brand-canvas/90 hover:text-brand-sand"
                    >
                      {SITE_SETTINGS.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-sand" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-brand-sand">
                      {dict.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${SITE_SETTINGS.email}`}
                      className="mt-0.5 inline-block break-all text-brand-canvas/90 hover:text-brand-sand"
                    >
                      {SITE_SETTINGS.email}
                    </a>
                  </div>
                </li>

                {SITE_SETTINGS.socialLinks.map((social) => (
                  <li key={social.url} className="flex items-start gap-3">
                    <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-sand" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-brand-sand">
                        {dict.contact.instagramLabel}
                      </p>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-brand-canvas/90 hover:text-brand-sand"
                      >
                        {social.handle || social.url}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-sand px-6 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-canvas hover:text-brand-forest"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{dict.nav.whatsappDirect}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
