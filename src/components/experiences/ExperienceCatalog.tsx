"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Destination, Experience } from "@/content";
import { pickLocalized, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ExperienceCard } from "./ExperienceCard";

interface ExperienceCatalogProps {
  locale: Locale;
  dict: Dictionary["experiences"];
  experiences: Experience[];
  destinations: Destination[];
}

export function ExperienceCatalog({
  locale,
  dict,
  experiences,
  destinations,
}: ExperienceCatalogProps) {
  const searchParams = useSearchParams();
  const initialDestination = searchParams.get("destino") || "all";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDestination, setSelectedDestination] =
    useState<string>(initialDestination);
  const [selectedDuration, setSelectedDuration] = useState<string>("all");

  const categoryKeys = Object.keys(dict.categories);

  const filtered = useMemo(() => {
    return experiences.filter((exp) => {
      if (
        selectedCategory !== "all" &&
        !exp.categories.includes(selectedCategory)
      ) {
        return false;
      }

      if (
        selectedDestination !== "all" &&
        exp.destination.slug !== selectedDestination
      ) {
        return false;
      }

      if (selectedDuration !== "all") {
        const days = exp.durationDays ?? 0;
        if (selectedDuration === "short" && !(days >= 1 && days <= 3)) {
          return false;
        }
        if (selectedDuration === "medium" && !(days >= 4 && days <= 6)) {
          return false;
        }
        if (selectedDuration === "long" && !(days >= 7)) {
          return false;
        }
      }

      return true;
    });
  }, [experiences, selectedCategory, selectedDestination, selectedDuration]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedDestination("all");
    setSelectedDuration("all");
  };

  return (
    <div>
      {/* Barra de filtros */}
      <div className="rounded-2xl border border-brand-sand/35 bg-white/60 p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="filter-category"
              className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/75"
            >
              {dict.filterCategory}
            </label>
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-2.5 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
            >
              <option value="all">{dict.allCategories}</option>
              {categoryKeys.map((key) => (
                <option key={key} value={key}>
                  {dict.categories[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-destination"
              className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/75"
            >
              {dict.filterDestination}
            </label>
            <select
              id="filter-destination"
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-2.5 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
            >
              <option value="all">{dict.allDestinations}</option>
              {destinations.map((dest) => (
                <option key={dest.id} value={dest.slug}>
                  {pickLocalized(dest.name, locale)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-duration"
              className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/75"
            >
              {dict.filterDuration}
            </label>
            <select
              id="filter-duration"
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-2.5 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
            >
              <option value="all">{dict.allDurations}</option>
              <option value="short">{dict.durationShort}</option>
              <option value="medium">{dict.durationMedium}</option>
              <option value="long">{dict.durationLong}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grilla de resultados */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              locale={locale}
              dict={dict}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-brand-sand/35 bg-white/55 px-6 py-14 text-center">
          <h3 className="font-serif text-2xl text-brand-forest">
            {dict.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-brand-forest/75">
            {dict.emptyDescription}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-full bg-brand-sand px-6 py-2.5 text-sm font-medium text-brand-canvas transition hover:bg-brand-forest"
          >
            {dict.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
}
