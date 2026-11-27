import type { Experience } from "./types";

/**
 * Catálogo de planes y experiencias turísticas.
 * Agrega nuevos objetos a este arreglo para publicar planes adicionales.
 */
export const EXPERIENCES: Experience[] = [
  {
    id: "exp-quindio-mujeres",
    title: {
      es: "Quindío Esencial: Retiro para Mujeres Viajeras",
      en: "Essential Quindío: Retreat for Solo Female Travelers",
    },
    slug: "quindio-esencial-mujeres-viajeras",
    destination: {
      id: "dest-quindio",
      name: { es: "Quindío & Corazón Cafetero", en: "Quindío & Coffee Heartland" },
      slug: "quindio",
      region: "eje-cafetero",
    },
    categories: ["mujeres-viajeras", "bienestar", "cultura-local"],
    audienceFocus: {
      es: "Mujeres que viajan solas y buscan comunidad segura",
      en: "Solo female travelers seeking safe community",
    },
    durationLabel: {
      es: "4 días / 3 noches",
      en: "4 days / 3 nights",
    },
    durationDays: 4,
    immersionLevel: "profunda",
    isFeatured: true,
    coverImage: {
      src: "/images/exp-quindio-mujeres.jpg",
      alt: "Grupo de mujeres compartiendo un retiro de bienestar en el Quindío",
    },
    gallery: [
      {
        src: "/images/exp-quindio-mujeres.jpg",
        alt: "Mañana de bienestar en finca cafetera del Quindío",
      },
      {
        src: "/images/hero-cocora.jpg",
        alt: "Contemplación al amanecer en el Valle de Cocora",
      },
      {
        src: "/images/destino-quindio.jpg",
        alt: "Arquitectura tradicional entre cafetales",
      },
    ],
    summary: {
      es: "Una experiencia pensada para mujeres que desean recorrer el Quindío de una manera diferente: segura, pausada y rodeada de naturaleza, café de origen y círculos de bienestar.",
      en: "A journey crafted for women who wish to experience Quindío differently: safe, unhurried, and surrounded by nature, origin coffee, and wellness circles.",
    },
    itinerary: [
      {
        dayNumber: 1,
        title: {
          es: "Llegada al Quindío y círculo de bienvenida",
          en: "Arrival in Quindío & welcome circle",
        },
        description: {
          es: "Recepción personalizada en Armenia y traslado a finca boutique entre cafetales. Tarde de infusiones aromáticas, descanso y cena consciente de bienvenida.",
          en: "Personal pickup in Armenia and transfer to a boutique coffee finca. Afternoon herbal infusions, rest, and a mindful welcome dinner.",
        },
      },
      {
        dayNumber: 2,
        title: {
          es: "Amanecer en Cocora y baño de bosque",
          en: "Sunrise in Cocora & forest bathing",
        },
        description: {
          es: "Salida temprana para caminar en calma entre palmas de cera antes de las multitudes, seguida de práctica guiada de respiración y almuerzo local en finca.",
          en: "Early departure for a peaceful walk among wax palms before the crowds, followed by guided breathwork and a farm-to-table lunch.",
        },
      },
      {
        dayNumber: 3,
        title: {
          es: "Mujeres caficultoras, cata sensorial y autocuidado",
          en: "Women coffee growers, sensory tasting & self-care",
        },
        description: {
          es: "Encuentro íntimo con productoras locales de café especial, taller artesanal y tarde libre de spa natural o lectura frente a la montaña.",
          en: "Intimate encounter with local women specialty coffee producers, artisan workshop, and an afternoon of natural spa or mountain reading.",
        },
      },
      {
        dayNumber: 4,
        title: {
          es: "Siembra simbólica y regreso a tu origen",
          en: "Symbolic planting & return to your origin",
        },
        description: {
          es: "Desayuno saludable, ritual de cierre con siembra de árbol nativo como huella viva en el Quindío y traslado al aeropuerto o terminal.",
          en: "Wholesome breakfast, closing ritual planting a native tree as a living footprint in Quindío, and transfer to the airport.",
        },
      },
    ],
    included: [
      {
        es: "3 noches de hospedaje en finca boutique verificada",
        en: "3 nights in a vetted boutique coffee finca",
      },
      {
        es: "Alimentación consciente (desayunos y cenas locales)",
        en: "Mindful dining (local breakfasts and dinners)",
      },
      {
        es: "Acompañamiento permanente y traslados internos privados",
        en: "Continuous guidance and private local transfers",
      },
      {
        es: "Experiencias de café de origen, bienestar y siembra nativa",
        en: "Origin coffee, wellness, and native tree-planting sessions",
      },
    ],
    notIncluded: [
      {
        es: "Tiquetes aéreos hacia/desde Armenia o Pereira",
        en: "Flights to/from Armenia or Pereira",
      },
      {
        es: "Gastos personales o consumos no especificados",
        en: "Personal expenses not listed",
      },
    ],
    recommendations: {
      es: "Llevar calzado cómodo para senderismo suave, chaqueta ligera para las mañanas frescas de montaña, bloqueador solar biodegradable y ropa cómoda para sesiones de respiración.",
      en: "Bring comfortable shoes for gentle hiking, a light jacket for cool mountain mornings, biodegradable sunscreen, and relaxed clothing for breathwork.",
    },
    priceFrom: null,
    currency: "COP",
  },
  {
    id: "exp-grupo-bienestar",
    title: {
      es: "Círculo de Bienestar y Bosque de Niebla",
      en: "Wellness Circle & Cloud Forest Immersion",
    },
    slug: "circulo-bienestar-bosque-niebla",
    destination: {
      id: "dest-andes",
      name: { es: "Bosques de Niebla Andinos", en: "Andean Cloud Forests" },
      slug: "bosques-de-niebla",
      region: "andes",
    },
    categories: ["bienestar", "naturaleza", "sostenibilidad"],
    audienceFocus: {
      es: "Grupos de bienestar y retiros privados",
      en: "Wellness groups and private retreats",
    },
    durationLabel: {
      es: "3 días / 2 noches",
      en: "3 days / 2 nights",
    },
    durationDays: 3,
    immersionLevel: "moderada",
    isFeatured: true,
    coverImage: {
      src: "/images/sostenibilidad-naturaleza.jpg",
      alt: "Sendero rodeado de bosque de niebla andino y agua pura",
    },
    gallery: [
      {
        src: "/images/sostenibilidad-naturaleza.jpg",
        alt: "Reserva natural de bosque de niebla en Colombia",
      },
      {
        src: "/images/exp-quindio-mujeres.jpg",
        alt: "Espacio grupal de bienestar en la montaña",
      },
    ],
    summary: {
      es: "Diseñado para grupos pequeños de bienestar, amigas o facilitadoras que buscan un entorno natural privado en el Quindío para pausar, reconectar y cuidar el entorno.",
      en: "Designed for small wellness groups, friends, or facilitators seeking a private natural sanctuary in Quindío to pause, reconnect, and care for the land.",
    },
    itinerary: [
      {
        dayNumber: 1,
        title: {
          es: "Inmersión en la reserva y desconexión digital",
          en: "Reserve check-in & digital detox",
        },
        description: {
          es: "Bienvenida con bebida caliente de hierbas de montaña, recorrido suave por el sendero ecológico y sesión vespertina de calma.",
          en: "Welcome with warm mountain herb tea, gentle eco-trail walk, and an evening grounding session.",
        },
      },
      {
        dayNumber: 2,
        title: {
          es: "Baño de bosque, agua viva y cocina de la huerta",
          en: "Forest bathing, living water & garden-to-table cuisine",
        },
        description: {
          es: "Jornada completa de prácticas de bienestar al aire libre, visita a huerta orgánica y fogata nocturna bajo las estrellas.",
          en: "Full day of outdoor wellness practices, organic garden visit, and an evening bonfire under the stars.",
        },
      },
      {
        dayNumber: 3,
        title: {
          es: "Despertar consciente y cierre",
          en: "Mindful awakening & closing",
        },
        description: {
          es: "Práctica suave al amanecer, desayuno campesino y retorno hacia Armenia con corazón ligero.",
          en: "Gentle sunrise practice, traditional countryside breakfast, and return to Armenia feeling restored.",
        },
      },
    ],
    included: [
      {
        es: "Alojamiento exclusivo en eco-lodge rodeado de bosque",
        en: "Exclusive lodging in a forest-surrounded eco-lodge",
      },
      {
        es: "Alimentación vegetariana o tradicional consciente",
        en: "Mindful vegetarian or traditional meals",
      },
      {
        es: "Guianza local y acceso a reserva natural",
        en: "Local guide and nature reserve entry",
      },
    ],
    notIncluded: [
      {
        es: "Transporte aéreo o terrestre fuera del Quindío",
        en: "Air or ground transport outside Quindío",
      },
    ],
    recommendations: {
      es: "Ideal para grupos de 4 a 12 personas. Podemos adaptar horarios y sesiones si vienes con tu propio facilitador o terapeuta.",
      en: "Ideal for groups of 4 to 12 guests. We can tailor schedules and sessions if you travel with your own facilitator.",
    },
    priceFrom: null,
    currency: "COP",
  },
  {
    id: "exp-cultura-cafetera",
    title: {
      es: "Raíces del Café: Cultura Viva en el Quindío",
      en: "Coffee Roots: Living Culture in Quindío",
    },
    slug: "raices-del-cafe-quindio",
    destination: {
      id: "dest-cocora",
      name: { es: "Salento & Valle de Cocora", en: "Salento & Cocora Valley" },
      slug: "salento-cocora",
      region: "eje-cafetero",
    },
    categories: ["cultura-local", "sostenibilidad", "mujeres-viajeras"],
    audienceFocus: {
      es: "Viajeras y viajeros que buscan historia y autenticidad",
      en: "Travelers seeking history and local authenticity",
    },
    durationLabel: {
      es: "5 días / 4 noches",
      en: "5 days / 4 nights",
    },
    durationDays: 5,
    immersionLevel: "profunda",
    isFeatured: true,
    coverImage: {
      src: "/images/destino-quindio.jpg",
      alt: "Finca cafetera tradicional del Quindío rodeada de montañas",
    },
    gallery: [
      {
        src: "/images/destino-quindio.jpg",
        alt: "Paisaje Cultural Cafetero del Quindío",
      },
      {
        src: "/images/hero-cocora.jpg",
        alt: "Palmas de cera en el Valle de Cocora",
      },
    ],
    summary: {
      es: "Un viaje lento por pueblos cordilleranos, talleres de cerámica y cestería quindiana, fincas agroecológicas y senderos poco transitados del Quindío.",
      en: "A slow journey through Andean coffee towns, Quindío ceramics and basketry workshops, agroecological farms, and quiet mountain trails.",
    },
    itinerary: [
      {
        dayNumber: 1,
        title: {
          es: "Llegada al Paisaje Cultural Cafetero",
          en: "Arrival in the Coffee Cultural Landscape",
        },
        description: {
          es: "Instalación en hospedaje rural con encanto y tarde de conversación alrededor de una taza de café filtrado.",
          en: "Check-in at a charming rural stay and afternoon conversation over locally brewed specialty coffee.",
        },
      },
      {
        dayNumber: 2,
        title: {
          es: "Oficios tradicionales y gastronomía de origen",
          en: "Traditional crafts & origin gastronomy",
        },
        description: {
          es: "Visita a taller de artesanía en fibra natural y cocina tradicional en fogón campesino.",
          en: "Visit to a natural-fiber craft workshop and traditional countryside cooking session.",
        },
      },
      {
        dayNumber: 3,
        title: {
          es: "Valle de Cocora y reservas comunitarias",
          en: "Cocora Valley & community reserves",
        },
        description: {
          es: "Caminata guiada en horario sereno por Cocora y encuentro con proyectos locales de conservación del cóndor y palma de cera.",
          en: "Guided walk during quiet hours in Cocora and meeting with local conservation projects.",
        },
      },
      {
        dayNumber: 4,
        title: {
          es: "De la semilla a la taza en finca regenerativa",
          en: "From seed to cup on a regenerative farm",
        },
        description: {
          es: "Recorrido por cafetal bajo sombra, recolección simbólica y cata sensorial guiada.",
          en: "Walk through shade-grown coffee plots, harvest experience, and guided sensory tasting.",
        },
      },
      {
        dayNumber: 5,
        title: {
          es: "Mañana libre y despedida",
          en: "Free morning & farewell",
        },
        description: {
          es: "Tiempo para disfrutar los jardines de la finca y traslado privado de salida.",
          en: "Time to enjoy the finca gardens and private departure transfer.",
        },
      },
    ],
    included: [
      {
        es: "4 noches de hospedaje en fincas rurales seleccionadas",
        en: "4 nights at handpicked rural coffee fincas",
      },
      {
        es: "Todas las experiencias culturales, artesanales y de café",
        en: "All cultural, artisan, and coffee experiences",
      },
      {
        es: "Transporte privado local y acompañamiento continuo",
        en: "Private local transport and continuous support",
      },
    ],
    notIncluded: [
      {
        es: "Tiquetes aéreos y almuerzos libres no detallados",
        en: "Flights and unspecified meals",
      },
    ],
    recommendations: {
      es: "Trae cámara o libreta de viaje: es una ruta ideal para conectar sin afán con la calidez de nuestra gente.",
      en: "Bring a journal or camera: this route is ideal for unhurried connection with the warmth of local people.",
    },
    priceFrom: null,
    currency: "COP",
  },
];

export function getFeaturedExperiences(): Experience[] {
  const featured = EXPERIENCES.filter((item) => item.isFeatured);
  return featured.length > 0 ? featured : EXPERIENCES.slice(0, 6);
}

export function getExperienceBySlug(slug: string): Experience | undefined {
  return EXPERIENCES.find((item) => item.slug === slug);
}

export function getAllExperienceSlugs(): string[] {
  return EXPERIENCES.map((item) => item.slug);
}
