"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ItineraryDay } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import { SeedBullet } from "@/components/ui/SeedDivider";

interface ItineraryAccordionProps {
  locale: Locale;
  dayPrefix: string;
  items: ItineraryDay[];
}

export function ItineraryAccordion({
  locale,
  dayPrefix,
  items,
}: ItineraryAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const title = pickLocalized(item.title, locale);
        const description = pickLocalized(item.description, locale);

        return (
          <div
            key={`${item.dayNumber}-${idx}`}
            className="overflow-hidden rounded-2xl border border-brand-sand/35 bg-white/60 transition"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3.5">
                <SeedBullet className="h-5 w-4" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
                    {dayPrefix} {item.dayNumber}
                  </span>
                  <h3 className="font-serif text-lg text-brand-forest md:text-xl">
                    {title}
                  </h3>
                </div>
              </div>

              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-sand transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-brand-sand/20 px-5 pb-5 pt-4 pl-12 text-sm leading-relaxed text-brand-forest/80 md:text-base">
                {description}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
