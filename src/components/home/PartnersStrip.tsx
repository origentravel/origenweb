import { BrandImage } from "@/components/ui/BrandImage";
import type { Partner } from "@/content";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface PartnersStripProps {
  dict: Dictionary["home"];
  partners: Partner[];
}

export function PartnersStrip({ dict, partners }: PartnersStripProps) {
  if (partners.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-brand-sand/25 bg-white/45 py-14">
      <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
          {dict.partnersTitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-10">
          {partners.map((partner) => {
            const content = (
              <div className="relative h-12 w-36 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0">
                <BrandImage
                  src={partner.logo.src}
                  alt={partner.logo.alt || partner.name}
                  fill
                  sizes="144px"
                  spinnerSize="sm"
                  className="object-contain"
                />
              </div>
            );

            return partner.url ? (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                title={partner.name}
              >
                {content}
              </a>
            ) : (
              <div key={partner.id} title={partner.name}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
