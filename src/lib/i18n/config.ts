export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export interface LocalizedValue {
  es?: string | null;
  en?: string | null;
}

export function pickLocalized(
  field?: LocalizedValue | null,
  locale: Locale = defaultLocale,
  fallback = ""
): string {
  if (!field) return fallback;
  const preferred = field[locale]?.trim();
  if (preferred) return preferred;
  const spanish = field.es?.trim();
  if (spanish) return spanish;
  const english = field.en?.trim();
  if (english) return english;
  return fallback;
}
