import type { Locale } from "./i18n/config";

export function sanitizeWhatsAppNumber(phone?: string | null): string {
  const digits = (phone || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "573107269107").replace(
    /\D/g,
    ""
  );
  return digits || "573107269107";
}

export function buildWhatsAppUrl(phone: string | null | undefined, message: string): string {
  const cleanPhone = sanitizeWhatsAppNumber(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildExperienceWhatsAppMessage(
  title: string,
  locale: Locale,
  customMessage?: string | null
): string {
  if (customMessage && customMessage.trim()) {
    return customMessage.trim();
  }
  if (locale === "en") {
    return `Hello Origen Travel, I am interested in booking the experience: ${title}.`;
  }
  return `Hola Origen Travel, me interesa reservar el plan: ${title}.`;
}
