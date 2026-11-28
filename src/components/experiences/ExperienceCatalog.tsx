import type { Experience } from "@/content";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ExperienceCard } from "./ExperienceCard";

interface ExperienceCatalogProps {
  locale: Locale;
  dict: Dictionary["experiences"];
  experiences: Experience[];
}

export function ExperienceCatalog({
  locale,
  dict,
  experiences,
}: ExperienceCatalogProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {experiences.map((exp) => (
        <ExperienceCard
          key={exp.id}
          experience={exp}
          locale={locale}
          dict={dict}
        />
      ))}
    </div>
  );
}
