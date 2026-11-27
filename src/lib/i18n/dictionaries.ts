import type { Locale } from "./config";

export interface Dictionary {
  nav: {
    home: string;
    experiences: string;
    destinations: string;
    sustainability: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    whatsappDirect: string;
  };
  home: {
    viewAllExperiences: string;
    learnMorePurpose: string;
    discoverSustainability: string;
    meetTeam: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
    partnersTitle: string;
  };
  experiences: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterCategory: string;
    filterDestination: string;
    filterDuration: string;
    allCategories: string;
    allDestinations: string;
    allDurations: string;
    durationShort: string;
    durationMedium: string;
    durationLong: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    viewPlan: string;
    priceFromLabel: string;
    tailorMadePrice: string;
    immersionLabel: string;
    categories: Record<string, string>;
    immersionLevels: Record<string, string>;
    detail: {
      backToCatalog: string;
      overview: string;
      itineraryTitle: string;
      dayPrefix: string;
      includedTitle: string;
      notIncludedTitle: string;
      recommendationsTitle: string;
      galleryTitle: string;
      bookingCardEyebrow: string;
      bookingCardNote: string;
      reserveWhatsapp: string;
      customInquiry: string;
    };
  };
  destinations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreExperiences: string;
    regions: Record<string, string>;
  };
  sustainability: {
    eyebrow: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  about: {
    eyebrow: string;
    teamTitle: string;
    teamSubtitle: string;
    ctaButton: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    officeLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    instagramLabel: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      travelType: string;
      travelTypes: {
        soloFemale: string;
        wellnessGroup: string;
        tailorMade: string;
        other: string;
      };
      travelDate: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      successTitle: string;
      successDescription: string;
      openWhatsappSummary: string;
      errorRequired: string;
      errorEmail: string;
      errorServer: string;
    };
  };
  footer: {
    navigationTitle: string;
    destinationsTitle: string;
    legalTitle: string;
    contactTitle: string;
    rntLabel: string;
    nitLabel: string;
    sustainabilityPolicy: string;
    rightsReserved: string;
  };
  whatsappFloatingLabel: string;
}

const es: Dictionary = {
  nav: {
    home: "Inicio",
    experiences: "Experiencias",
    destinations: "Destinos",
    sustainability: "Sostenibilidad",
    about: "Nosotros",
    contact: "Contáctanos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    whatsappDirect: "Escribir por WhatsApp",
  },
  home: {
    viewAllExperiences: "Explorar todas las experiencias",
    learnMorePurpose: "Conoce nuestro propósito",
    discoverSustainability: "Turismo regenerativo",
    meetTeam: "Sobre nosotros",
    testimonialsEyebrow: "Voces reales",
    testimonialsTitle: "Viajeras y viajeros que sembraron su origen",
    partnersTitle: "Aliados y anfitriones locales",
  },
  experiences: {
    eyebrow: "Catálogo Curado",
    title: "Experiencias diseñadas con propósito",
    subtitle:
      "Recorridos íntimos en el Quindío y Colombia para mujeres que viajan solas, grupos de bienestar y almas en busca de reconexión auténtica.",
    filterCategory: "Tipo de experiencia",
    filterDestination: "Destino",
    filterDuration: "Duración",
    allCategories: "Todas",
    allDestinations: "Todos los destinos",
    allDurations: "Cualquier duración",
    durationShort: "1 a 3 días",
    durationMedium: "4 a 6 días",
    durationLong: "7+ días",
    emptyTitle: "No encontramos experiencias con esos filtros",
    emptyDescription:
      "Prueba limpiando los filtros o escríbenos por WhatsApp para diseñar un viaje a tu medida.",
    resetFilters: "Ver todas las experiencias",
    viewPlan: "Ver experiencia",
    priceFromLabel: "Desde",
    tailorMadePrice: "A cotizar a la medida",
    immersionLabel: "Inmersión",
    categories: {
      bienestar: "Bienestar",
      "mujeres-viajeras": "Mujeres que viajan solas",
      naturaleza: "Naturaleza",
      "cultura-local": "Cultura Local",
      sostenibilidad: "Sostenibilidad",
    },
    immersionLevels: {
      suave: "Suave",
      moderada: "Moderada",
      profunda: "Profunda",
    },
    detail: {
      backToCatalog: "Volver a experiencias",
      overview: "Esencia del recorrido",
      itineraryTitle: "Itinerario día a día",
      dayPrefix: "Día",
      includedTitle: "¿Qué incluye?",
      notIncludedTitle: "¿Qué no incluye?",
      recommendationsTitle: "Recomendaciones para tu viaje",
      galleryTitle: "Postales del territorio",
      bookingCardEyebrow: "Reserva y asesoría personalizada",
      bookingCardNote:
        "Cada grupo y viajera recibe acompañamiento directo desde Armenia, Quindío antes, durante y después de la experiencia.",
      reserveWhatsapp: "Reservar por WhatsApp",
      customInquiry: "Diseñar a la medida",
    },
  },
  destinations: {
    eyebrow: "Territorios Vivos",
    title: "Destinos con raíz en Colombia",
    subtitle:
      "Comenzamos en el corazón del Quindío y te conectamos con santuarios naturales y comunidades anfitrionas en Colombia.",
    exploreExperiences: "Ver experiencias en este destino",
    regions: {
      "eje-cafetero": "Eje Cafetero / Quindío",
      andes: "Andes",
      caribe: "Caribe",
      pacifico: "Pacífico",
      amazonia: "Amazonía",
      internacional: "Internacional",
    },
  },
  sustainability: {
    eyebrow: "Turismo Consciente",
    ctaTitle: "¿Quieres viajar dejando una huella positiva?",
    ctaDescription:
      "Conversemos sobre cómo diseñamos cada recorrido respetando los ritmos de la naturaleza y fortaleciendo proyectos liderados en el territorio.",
    ctaButton: "Diseña tu viaje consciente",
  },
  about: {
    eyebrow: "Origen Travel Colombia",
    teamTitle: "Quiénes guían cada semilla",
    teamSubtitle:
      "Acompañamiento cercano y curaduría local desde el Quindío para que viajes segura, en calma y con sentido.",
    ctaButton: "Conversar con nuestro equipo",
  },
  contact: {
    eyebrow: "Diseña tu Viaje",
    title: "Cuéntanos cómo imaginas tu próxima experiencia",
    subtitle:
      "Ya sea que viajes sola por primera vez, organices un retiro de bienestar o busques descubrir el Quindío con otros ojos, te acompañamos paso a paso.",
    directTitle: "Atención directa desde el Quindío",
    directSubtitle:
      "Si prefieres una respuesta inmediata, escríbenos directamente por WhatsApp o correo.",
    officeLabel: "Sede",
    whatsappLabel: "WhatsApp",
    emailLabel: "Correo oficial",
    instagramLabel: "Instagram",
    form: {
      name: "Nombre completo",
      namePlaceholder: "Tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      phone: "WhatsApp o teléfono (opcional)",
      phonePlaceholder: "+57 300 ...",
      travelType: "Tipo de experiencia que buscas",
      travelTypes: {
        soloFemale: "Mujer viajando sola / Acompañada en grupo",
        wellnessGroup: "Grupo o retiro de bienestar",
        tailorMade: "Viaje a la medida en Quindío / Colombia",
        other: "Otra consulta",
      },
      travelDate: "Fecha tentativa o mes de viaje (opcional)",
      message: "Cuéntanos qué deseas vivir",
      messagePlaceholder:
        "Ej: Quiero conocer el Quindío de una forma tranquila, rodeada de naturaleza y bienestar...",
      submit: "Enviar solicitud",
      sending: "Enviando...",
      successTitle: "¡Recibimos tu mensaje!",
      successDescription:
        "Te responderemos muy pronto. Si deseas atención inmediata, puedes abrir este resumen directamente en nuestro WhatsApp.",
      openWhatsappSummary: "Continuar por WhatsApp",
      errorRequired: "Por favor completa tu nombre, correo y mensaje.",
      errorEmail: "Por favor ingresa un correo electrónico válido.",
      errorServer:
        "No pudimos enviar el formulario en este momento. Puedes escribirnos directo por WhatsApp.",
    },
  },
  footer: {
    navigationTitle: "Navegación",
    destinationsTitle: "Destinos",
    legalTitle: "Información Legal",
    contactTitle: "Contacto Directo",
    rntLabel: "RNT",
    nitLabel: "NIT",
    sustainabilityPolicy: "Política de Sostenibilidad",
    rightsReserved: "Todos los derechos reservados.",
  },
  whatsappFloatingLabel: "Asesoría por WhatsApp",
};

const en: Dictionary = {
  nav: {
    home: "Home",
    experiences: "Experiences",
    destinations: "Destinations",
    sustainability: "Sustainability",
    about: "About Us",
    contact: "Contact Us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    whatsappDirect: "Chat on WhatsApp",
  },
  home: {
    viewAllExperiences: "Explore all experiences",
    learnMorePurpose: "Discover our purpose",
    discoverSustainability: "Regenerative travel",
    meetTeam: "About us",
    testimonialsEyebrow: "Real Voices",
    testimonialsTitle: "Travelers who planted their origin",
    partnersTitle: "Local partners & hosts",
  },
  experiences: {
    eyebrow: "Curated Collection",
    title: "Purpose-driven experiences",
    subtitle:
      "Intimate journeys across Quindío and Colombia crafted for solo female travelers, wellness groups, and mindful explorers.",
    filterCategory: "Experience type",
    filterDestination: "Destination",
    filterDuration: "Duration",
    allCategories: "All",
    allDestinations: "All destinations",
    allDurations: "Any duration",
    durationShort: "1 to 3 days",
    durationMedium: "4 to 6 days",
    durationLong: "7+ days",
    emptyTitle: "No experiences match these filters",
    emptyDescription:
      "Try clearing your filters or message us on WhatsApp to design a tailor-made journey.",
    resetFilters: "View all experiences",
    viewPlan: "View experience",
    priceFromLabel: "From",
    tailorMadePrice: "Tailor-made quote",
    immersionLabel: "Immersion",
    categories: {
      bienestar: "Wellness",
      "mujeres-viajeras": "Solo Female Travel",
      naturaleza: "Nature",
      "cultura-local": "Local Culture",
      sostenibilidad: "Sustainability",
    },
    immersionLevels: {
      suave: "Gentle",
      moderada: "Moderate",
      profunda: "Deep",
    },
    detail: {
      backToCatalog: "Back to experiences",
      overview: "Journey essence",
      itineraryTitle: "Day-by-day itinerary",
      dayPrefix: "Day",
      includedTitle: "What is included",
      notIncludedTitle: "Not included",
      recommendationsTitle: "Travel recommendations",
      galleryTitle: "Postcards from the territory",
      bookingCardEyebrow: "Personalized booking & guidance",
      bookingCardNote:
        "Every guest and group receives direct support from Armenia, Quindío before, during, and after the journey.",
      reserveWhatsapp: "Book via WhatsApp",
      customInquiry: "Request custom trip",
    },
  },
  destinations: {
    eyebrow: "Living Territories",
    title: "Rooted destinations in Colombia",
    subtitle:
      "Starting in the heart of Quindío, we connect you with natural sanctuaries and local host communities across Colombia.",
    exploreExperiences: "See experiences in this destination",
    regions: {
      "eje-cafetero": "Coffee Region / Quindío",
      andes: "Andes",
      caribe: "Caribbean",
      pacifico: "Pacific",
      amazonia: "Amazon",
      internacional: "International",
    },
  },
  sustainability: {
    eyebrow: "Conscious Travel",
    ctaTitle: "Ready to travel leaving a positive mark?",
    ctaDescription:
      "Let us share how we design each itinerary respecting nature's rhythms and supporting local initiatives.",
    ctaButton: "Design your conscious trip",
  },
  about: {
    eyebrow: "Origen Travel Colombia",
    teamTitle: "Who guides every seed",
    teamSubtitle:
      "Close guidance and local curation from Quindío so you travel safely, calmly, and with meaning.",
    ctaButton: "Speak with our team",
  },
  contact: {
    eyebrow: "Design Your Journey",
    title: "Tell us how you envision your next experience",
    subtitle:
      "Whether you are traveling solo for the first time, hosting a wellness retreat, or seeking to discover Quindío differently, we guide you every step.",
    directTitle: "Direct support from Quindío",
    directSubtitle:
      "If you prefer an immediate reply, message us directly via WhatsApp or email.",
    officeLabel: "Location",
    whatsappLabel: "WhatsApp",
    emailLabel: "Official email",
    instagramLabel: "Instagram",
    form: {
      name: "Full name",
      namePlaceholder: "Your name",
      email: "Email address",
      emailPlaceholder: "you@email.com",
      phone: "WhatsApp or phone (optional)",
      phonePlaceholder: "+57 300 ...",
      travelType: "Type of experience",
      travelTypes: {
        soloFemale: "Solo female traveler / Accompanied group",
        wellnessGroup: "Wellness group or retreat",
        tailorMade: "Tailor-made trip in Quindío / Colombia",
        other: "Other inquiry",
      },
      travelDate: "Preferred travel dates or month (optional)",
      message: "Tell us what you wish to experience",
      messagePlaceholder:
        "E.g. I would love to discover Quindío at a calm pace surrounded by nature and wellness...",
      submit: "Send inquiry",
      sending: "Sending...",
      successTitle: "We received your inquiry!",
      successDescription:
        "We will get back to you shortly. For immediate guidance, you can send this summary straight to our WhatsApp.",
      openWhatsappSummary: "Continue on WhatsApp",
      errorRequired: "Please fill in your name, email, and message.",
      errorEmail: "Please enter a valid email address.",
      errorServer:
        "We could not send your inquiry right now. Please message us directly on WhatsApp.",
    },
  },
  footer: {
    navigationTitle: "Navigation",
    destinationsTitle: "Destinations",
    legalTitle: "Legal Information",
    contactTitle: "Direct Contact",
    rntLabel: "RNT",
    nitLabel: "NIT",
    sustainabilityPolicy: "Sustainability Policy",
    rightsReserved: "All rights reserved.",
  },
  whatsappFloatingLabel: "WhatsApp Advice",
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.es;
}
