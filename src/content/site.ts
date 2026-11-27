import type { SiteSettings } from "./types";

/**
 * Configuración global de marca, contacto, redes y datos legales (Colombia).
 * Edita aquí el número de WhatsApp cuando adquieran la línea corporativa.
 */
export const SITE_SETTINGS: SiteSettings = {
  brandName: "ORIGEN TRAVEL COLOMBIA",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "573107269107",
  whatsappDefaultMessage: {
    es:
      process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MESSAGE ||
      "Hola Origen Travel, estoy en la web y me gustaría información y asesoría para viajar a Colombia.",
    en: "Hello Origen Travel, I am visiting your website and would like information and advice on traveling to Colombia.",
  },
  phone: "+57 310 726 9107",
  email: "origentravelcolombia@gmail.com",
  addressArmenia: "Armenia, Quindío, Colombia",
  socialLinks: [
    {
      platform: "instagram",
      handle: "@origentravelcolombia",
      url: "https://www.instagram.com/origentravelcolombia/",
    },
  ],
  legalInfo: {
    businessName: "Origen Travel Colombia",
    rnt: "290417",
    nit: "1094894744-1",
    sustainabilityPolicyUrl: null,
    childProtectionNotice: {
      es: "En cumplimiento de la Ley 679 de 2001 y la Ley 1336 de 2009, rechazamos la explotación, la pornografía y el turismo sexual con niños, niñas y adolescentes.",
      en: "In compliance with Colombian Laws 679 of 2001 and 1336 of 2009, we strictly reject the exploitation, pornography, and sexual tourism involving children and adolescents.",
    },
  },
  seo: {
    metaTitle: {
      es: "Origen Travel Colombia | Turismo Consciente y Experiencias que Transforman",
      en: "Origen Travel Colombia | Conscious Travel & Transformative Experiences",
    },
    metaDescription: {
      es: "Experiencias curadas en el Quindío y Colombia para mujeres que viajan solas, grupos de bienestar y viajeros conscientes.",
      en: "Curated journeys in Quindío and Colombia for solo female travelers, wellness groups, and conscious explorers.",
    },
    ogImage: {
      src: "/images/hero-cocora.jpg",
      alt: "Origen Travel Colombia — Valle de Cocora",
    },
  },
};
