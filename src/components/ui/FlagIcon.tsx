import type { Locale } from "@/lib/i18n/config";

export function FlagIcon({
  locale,
  className = "h-4 w-4",
}: {
  locale: Locale;
  className?: string;
}) {
  if (locale === "es") {
    // Bandera de Colombia (ES) en formato circular limpio
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 rounded-full ring-1 ring-black/10 ${className}`}
      >
        <clipPath id="flag-co-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath="url(#flag-co-clip)">
          <rect x="0" y="0" width="24" height="12" fill="#FCD116" />
          <rect x="0" y="12" width="24" height="6" fill="#003893" />
          <rect x="0" y="18" width="24" height="6" fill="#CE1126" />
        </g>
      </svg>
    );
  }

  // Bandera de Reino Unido / Inglés (EN) en formato circular limpio
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 rounded-full ring-1 ring-black/10 ${className}`}
    >
      <clipPath id="flag-en-clip">
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath="url(#flag-en-clip)">
        <rect x="0" y="0" width="24" height="24" fill="#012169" />
        <path d="M0 0 L24 24 M24 0 L0 24" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" strokeWidth="2.2" />
        <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" strokeWidth="3.5" />
      </g>
    </svg>
  );
}
