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
      name: {
        es: "Quindío · Corazón del Eje Cafetero",
        en: "Quindío · Heart of the Coffee Region",
      },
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
        src: "/images/real/valle-cocora.jpg",
        alt: "Panorámica del Valle de Cocora en el Quindío",
      },
      {
        src: "/images/real/salento.jpg",
        alt: "Calle Real y balcones tradicionales en Salento, Quindío",
      },
      {
        src: "/images/real/cafe-metodos-chemex.jpg",
        alt: "Preparación de café de especialidad en método Chemex",
      },
    ],
    summary: {
      es: "Una experiencia pensada para mujeres que desean recorrer el Quindío —corazón del Eje Cafetero— de una manera diferente: segura, pausada y rodeada de naturaleza, café de especialidad y círculos de bienestar.",
      en: "A journey crafted for women who wish to experience Quindío —heart of Colombia's Coffee Axis— differently: safe, unhurried, and surrounded by nature, specialty coffee, and wellness circles.",
    },
    itinerary: [
      {
        dayNumber: 1,
        title: {
          es: "Llegada al Eje Cafetero y círculo de bienvenida",
          en: "Arrival in the Coffee Axis & welcome circle",
        },
        description: {
          es: "Recepción personalizada en Armenia y traslado a finca boutique entre cafetales. Tarde de infusiones aromáticas, descanso y cena consciente de bienvenida.",
          en: "Personal pickup in Armenia and transfer to a boutique coffee finca. Afternoon herbal infusions, rest, and a mindful welcome dinner.",
        },
      },
      {
        dayNumber: 2,
        title: {
          es: "Amanecer en Salento, Valle de Cocora y baño de bosque",
          en: "Sunrise in Salento, Cocora Valley & forest bathing",
        },
        description: {
          es: "Salida temprana para caminar en calma entre palmas de cera antes de las multitudes, visita a Salento y su arquitectura antigua cafetera, seguida de práctica guiada de respiración y almuerzo local.",
          en: "Early departure for a peaceful walk among wax palms before the crowds, visit to Salento's heritage architecture, followed by guided breathwork and a farm-to-table lunch.",
        },
      },
      {
        dayNumber: 3,
        title: {
          es: "Mujeres caficultoras, cata y tiendas de café de especialidad",
          en: "Women coffee growers, cupping & specialty coffee bars",
        },
        description: {
          es: "Encuentro íntimo con productoras locales de café especial en el Quindío, recorrido por tiendas de café de especialidad con distintos métodos de preparación (V60, Chemex, prensa y sifón) y tarde de autocuidado.",
          en: "Intimate encounter with local women specialty coffee producers in Quindío, tour of specialty coffee shops featuring diverse brewing methods (V60, Chemex, French press, siphon), and an afternoon of self-care.",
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
        es: "Experiencias de café de especialidad, bienestar y siembra nativa",
        en: "Specialty coffee, wellness, and native tree-planting sessions",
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
    id: "exp-cultura-cafetera",
    title: {
      es: "Ruta del Café en el Eje Cafetero: Fincas, Tradición y Métodos",
      en: "Coffee Axis Route: Fincas, Tradition & Brewing Methods",
    },
    slug: "raices-del-cafe-quindio",
    destination: {
      id: "dest-quindio",
      name: {
        es: "Quindío · Corazón del Eje Cafetero",
        en: "Quindío · Heart of the Coffee Region",
      },
      slug: "quindio",
      region: "eje-cafetero",
    },
    categories: ["cultura-local", "sostenibilidad", "mujeres-viajeras"],
    audienceFocus: {
      es: "Amantes del café, arquitectura tradicional y cultura del Eje Cafetero",
      en: "Lovers of specialty coffee, heritage architecture & Coffee Axis culture",
    },
    durationLabel: {
      es: "5 días / 4 noches",
      en: "5 days / 4 nights",
    },
    durationDays: 5,
    immersionLevel: "profunda",
    isFeatured: true,
    coverImage: {
      src: "/images/real/cafe-metodos-chemex.jpg",
      alt: "Método de preparación Chemex para café de especialidad colombiano",
    },
    gallery: [
      {
        src: "/images/real/cafe-metodos-v60.jpg",
        alt: "Estación de café de especialidad con método filtrado V60",
      },
      {
        src: "/images/real/cafe-colombia-grano.jpg",
        alt: "Cerezas de café en finca tradicional de Colombia",
      },
      {
        src: "/images/real/salento.jpg",
        alt: "Arquitectura antigua cafetera en Salento, Quindío",
      },
      {
        src: "/images/real/filandia.jpg",
        alt: "Parque principal y casas tradicionales en Filandia, Quindío",
      },
      {
        src: "/images/real/buenavista.jpg",
        alt: "Tradición y Jeep Willys en Buenavista, Quindío",
      },
    ],
    summary: {
      es: "Inmersión completa en el Quindío como parte esencial del Eje Cafetero: recorrido del café en fincas tradicionales, oficios artesanales, cata en tiendas de café de especialidad con distintos métodos de preparación y visita a Salento, Filandia y Buenavista.",
      en: "Complete immersion in Quindío as the heart of Colombia's Coffee Axis: farm-to-cup coffee tour, artisan traditions, specialty coffee shop tastings across brewing methods, and heritage towns Salento, Filandia, and Buenavista.",
    },
    itinerary: [
      {
        dayNumber: 1,
        title: {
          es: "Llegada al Quindío y primer encuentro cafetero",
          en: "Arrival in Quindío & first coffee gathering",
        },
        description: {
          es: "Instalación en finca de arquitectura tradicional del Eje Cafetero y bienvenida con cata introductoria de cafés de origen quindiano.",
          en: "Check-in at a traditional Coffee Axis finca and welcome tasting of single-origin Quindío coffees.",
        },
      },
      {
        dayNumber: 2,
        title: {
          es: "Recorrido del café en finca y tiendas de café de especialidad",
          en: "Farm coffee tour & specialty coffee brewing bars",
        },
        description: {
          es: "Caminata entre cafetales bajo sombra para conocer todo el proceso del grano (siembra, cosecha, beneficio y tostión). En la tarde, ruta por tiendas de café de especialidad para degustar distintos métodos de preparación: V60, Chemex, prensa francesa, aeropress y sifón japonés.",
          en: "Walk through shade-grown coffee plots learning the full seed-to-cup process. In the afternoon, curated hop across specialty coffee bars exploring different brewing methods: V60, Chemex, French press, AeroPress, and siphon.",
        },
      },
      {
        dayNumber: 3,
        title: {
          es: "Oficios tradicionales, cultura e historia viva del Eje Cafetero",
          en: "Traditional crafts, culture & living history of the Coffee Axis",
        },
        description: {
          es: "Encuentro con artesanos quindianos en talleres de cerámica y cestería en fibra natural, historia de la arquitectura tradicional cafetera y cocina típica preparada en fogón campesino.",
          en: "Meet Quindío artisans in ceramics and natural-fiber basketry workshops, explore the history of traditional coffee-region architecture, and savor countryside cuisine.",
        },
      },
      {
        dayNumber: 4,
        title: {
          es: "Pueblos con encanto: Salento, Valle de Cocora, Filandia y Buenavista",
          en: "Heritage towns: Salento, Cocora Valley, Filandia & Buenavista",
        },
        description: {
          es: "Recorrido sereno por Salento y el Valle de Cocora al amanecer, cestería tradicional y balcones antiguos en Filandia, y cierre al atardecer en los miradores cafeteros de Buenavista.",
          en: "Peaceful morning in Salento and Cocora Valley, traditional basketry and antique balconies in Filandia, and sunset views over high-altitude coffee farms in Buenavista.",
        },
      },
      {
        dayNumber: 5,
        title: {
          es: "Mañana libre entre cafetales y despedida",
          en: "Free morning among coffee hills & farewell",
        },
        description: {
          es: "Tiempo para disfrutar una última taza filtrada frente a las montañas del Quindío y traslado privado de salida.",
          en: "Time to savor one last pour-over cup facing the Quindío mountains and private departure transfer.",
        },
      },
    ],
    included: [
      {
        es: "4 noches de hospedaje en fincas rurales seleccionadas",
        en: "4 nights at handpicked rural coffee fincas",
      },
      {
        es: "Recorrido del café en finca, talleres locales y cata de métodos",
        en: "Coffee farm tour, local workshops & brewing methods tasting",
      },
      {
        es: "Ruta por Salento, Valle de Cocora, Filandia y Buenavista",
        en: "Guided route through Salento, Cocora Valley, Filandia & Buenavista",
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
      es: "Ideal para quienes quieren vivir la cultura cafetera del Quindío en profundidad, desde la tradición campesina hasta las barras modernas de café de especialidad.",
      en: "Ideal for travelers wanting to experience Quindío's coffee culture deeply, from traditional farming roots to modern specialty coffee bars.",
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
        src: "/images/real/colibri.jpg",
        alt: "Avistamiento de colibríes y fauna nativa en el Quindío",
      },
      {
        src: "/images/exp-quindio-mujeres.jpg",
        alt: "Espacio grupal de bienestar en la montaña",
      },
    ],
    summary: {
      es: "Diseñado para grupos pequeños de bienestar, amigas o facilitadoras que buscan un entorno natural privado en el Quindío y el Eje Cafetero para pausar, reconectar y cuidar el entorno.",
      en: "Designed for small wellness groups, friends, or facilitators seeking a private natural sanctuary in Quindío and the Coffee Axis to pause, reconnect, and care for the land.",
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
