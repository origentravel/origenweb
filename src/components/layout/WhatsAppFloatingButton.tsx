"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppFloatingButtonProps {
  phone: string;
  message: string;
  label: string;
}

export function WhatsAppFloatingButton({
  phone,
  message,
  label,
}: WhatsAppFloatingButtonProps) {
  const href = buildWhatsAppUrl(phone, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-brand-forest px-4 py-3 text-sm font-medium text-brand-canvas shadow-lg ring-1 ring-brand-sand/50 transition hover:bg-brand-sand hover:text-brand-canvas md:bottom-7 md:right-7"
    >
      <MessageCircle className="h-5 w-5 text-brand-sand group-hover:text-brand-canvas" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
