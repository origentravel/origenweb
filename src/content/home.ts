import type { HomePageData } from "./types";

/**
 * Contenido editable de la Página de Inicio (Hero, 6 Pilares, Propósito y Confianza).
 * Para cambiar una foto, súbela a `public/images/` y actualiza su ruta `src`.
 */
export const HOME_PAGE: HomePageData = {
  hero: {
    mediaType: "image",
    bannerImage: {
      src: "/images/hero-cocora.jpg",
      alt: "Amanecer entre palmas de cera en el Valle de Cocora, Quindío, Colombia",
    },
    eyebrow: {
      es: "Armenia, Quindío · Turismo Consciente",
      en: "Armenia, Quindío · Conscious Travel",
    },
    headline: {
      es: "Viajes que dejan huella, experiencias que transforman.",
      en: "Journeys that leave a mark, experiences that transform.",
    },
    headlineEmphasis: {
      es: "transforman.",
      en: "transform.",
    },
    subtitle: {
      es: "Reconecta con tu esencia, con la naturaleza y con las comunidades locales a través de viajes conscientes y experiencias de bienestar en el corazón de Colombia.",
      en: "Reconnect with your essence, nature, and local communities through conscious journeys and wellness experiences in the heart of Colombia.",
    },
    ctaLabel: {
      es: "Descubre tu origen",
      en: "Discover your origin",
    },
    ctaHref: "/experiencias",
  },
  essenceSectionTitle: {
    es: "Esencia Origen",
    en: "Origen Essence",
  },
  essenceManifesto: {
    es: "No vendemos solo viajes, vendemos una transformación personal a través del viaje; el viaje es únicamente el medio. Una semilla tiene el potencial de convertirse en un bosque; así mismo, un viaje tiene el potencial de convertirse en un nuevo comienzo.",
    en: "We do not just sell trips, we offer personal transformation through travel; the journey is merely the medium. A seed holds the potential to become a forest; likewise, a journey holds the potential to become a new beginning.",
  },
  essencePillars: [
    {
      iconName: "leaf",
      title: {
        es: "Vuelve al origen de la naturaleza",
        en: "Return to nature's origin",
      },
      description: {
        es: "Sumérgete en montañas de niebla, bosques nativos y paisajes vivos lejos del turismo masivo.",
        en: "Immerse yourself in cloud forests, native landscapes, and living mountains away from mass tourism.",
      },
    },
    {
      iconName: "sprout",
      title: {
        es: "Aporta con acciones sostenibles",
        en: "Contribute with sustainable actions",
      },
      description: {
        es: "Cada ruta impulsa fincas regenerativas, anfitriones locales y prácticas de bajo impacto ambiental.",
        en: "Every route supports regenerative farms, local hosts, and low-impact environmental practices.",
      },
    },
    {
      iconName: "heart",
      title: {
        es: "Encuentra bienestar físico y mental",
        en: "Find physical and mental well-being",
      },
      description: {
        es: "Ritmos pausados, respiración, alimentación consciente y espacios pensados para tu descanso real.",
        en: "Unhurried pacing, breathwork, mindful nourishment, and spaces crafted for genuine restoration.",
      },
    },
    {
      iconName: "compass",
      title: {
        es: "Reconecta contigo misma",
        en: "Reconnect with yourself",
      },
      description: {
        es: "Experiencias seguras y contenidas ideales para mujeres que viajan solas o en círculos de bienestar.",
        en: "Safe, nurturing journeys tailored for solo female travelers and mindful wellness circles.",
      },
    },
    {
      iconName: "mapPin",
      title: {
        es: "Conoce el origen de cada territorio",
        en: "Discover the origin of each place",
      },
      description: {
        es: "Historias reales de caficultores, artesanas y guardianes del Quindío contadas de primera mano.",
        en: "Authentic stories from coffee growers, artisans, and guardians of Quindío shared firsthand.",
      },
    },
    {
      iconName: "sparkles",
      title: {
        es: "Vuelve a tu origen reconfortada",
        en: "Return home restored",
      },
      description: {
        es: "Más que fotografías, te llevas una semilla de calma, claridad y propósito que florece al regresar.",
        en: "Beyond photographs, you carry home a seed of calm, clarity, and purpose that keeps blooming.",
      },
    },
  ],
  featuredTitle: {
    es: "Experiencias Curadas en el Quindío",
    en: "Curated Experiences in Quindío",
  },
  featuredSubtitle: {
    es: "Rutas íntimas pensadas para conocer el Quindío de una manera diferente, con enfoque en mujeres que viajan solas y grupos de bienestar.",
    en: "Intimate itineraries designed to experience Quindío differently, crafted for solo female travelers and wellness groups.",
  },
  purposeSection: {
    title: {
      es: "Conocer el Quindío de una manera diferente",
      en: "Experiencing Quindío in a different way",
    },
    quote: {
      es: "«Una semilla tiene el potencial de convertirse en un bosque; así mismo, un viaje tiene el potencial de convertirse en un nuevo comienzo.»",
      en: "“A seed holds the potential to become a forest; likewise, a journey holds the potential to become a new beginning.”",
    },
    story: {
      es: "Nacimos en el Quindío con la convicción de transformar la manera de recorrer Colombia. Diseñamos encuentros pausados, seguros y profundos donde las mujeres que viajan solas y los grupos de bienestar encuentran contención, naturaleza viva y conexión genuina con nuestra tierra cafetera.",
      en: "Born in Quindío with the conviction to transform how Colombia is explored. We craft unhurried, safe, and meaningful journeys where solo female travelers and wellness groups find genuine care, living nature, and deep connection with our coffee homeland.",
    },
    image: {
      src: "/images/destino-quindio.jpg",
      alt: "Paisaje cultural cafetero en el Quindío al amanecer",
    },
  },
  trustBanner: {
    title: {
      es: "Viaja acompañada, segura y con propósito",
      en: "Travel accompanied, safely, and with purpose",
    },
    description: {
      es: "Sabemos lo importante que es sentir confianza cuando viajas sola o coordinas un grupo de bienestar. Nuestro equipo en Armenia te acompaña desde el primer contacto hasta tu regreso a casa.",
      en: "We understand how important trust feels when traveling solo or organizing a wellness group. Our team in Armenia supports you from your very first message until you arrive safely home.",
    },
    highlights: [
      {
        es: "Anfitriones locales verificados en el Quindío",
        en: "Vetted local hosts across Quindío",
      },
      {
        es: "Grupos reducidos y acompañamiento 1 a 1 por WhatsApp",
        en: "Small intimate groups & 1-on-1 WhatsApp guidance",
      },
      {
        es: "Agencia formal registrada — RNT 290417",
        en: "Officially registered agency — RNT 290417",
      },
    ],
  },
};
