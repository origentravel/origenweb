import type {
  AboutPageData,
  Partner,
  SustainabilityPageData,
  Testimonial,
} from "./types";

export const SUSTAINABILITY_PAGE: SustainabilityPageData = {
  heroImage: {
    src: "/images/sostenibilidad-naturaleza.jpg",
    alt: "Bosque nativo y agua cristalina en los Andes colombianos",
  },
  title: {
    es: "Turismo que regenera la tierra y fortalece la comunidad",
    en: "Tourism that regenerates the land and uplifts communities",
  },
  intro: {
    es: "En Origen Travel Colombia creemos que una semilla tiene el potencial de convertirse en un bosque. Cada viaje está diseñado para devolverle a la naturaleza y a las comunidades anfitrionas más de lo que tomamos.",
    en: "At Origen Travel Colombia we believe a seed holds the potential to become a forest. Every journey is designed to give back to nature and local communities more than we take.",
  },
  commitments: [
    {
      title: {
        es: "Siembra de especies nativas en el Quindío",
        en: "Native tree planting in Quindío",
      },
      description: {
        es: "Promovemos jornadas de reforestación y protección de nacimientos de agua junto a reservas rurales del territorio.",
        en: "We support reforestation days and watershed protection alongside rural nature reserves.",
      },
      metricLabel: {
        es: "1 viaje = 1 semilla viva",
        en: "1 journey = 1 living seed",
      },
      image: {
        src: "/images/sostenibilidad-naturaleza.jpg",
        alt: "Conservación de bosques nativos y fuentes hídricas",
      },
    },
    {
      title: {
        es: "Economía local y liderazgo femenino",
        en: "Local economy & women leadership",
      },
      description: {
        es: "Priorizamos fincas familiares, cocineras tradicionales, guías locales y proyectos liderados por mujeres en el Eje Cafetero.",
        en: "We prioritize family fincas, traditional cooks, local guides, and women-led initiatives across the Coffee Region.",
      },
      metricLabel: {
        es: "100% anfitriones locales",
        en: "100% local hosts",
      },
      image: {
        src: "/images/exp-quindio-mujeres.jpg",
        alt: "Encuentro con anfitrionas y bienestar en finca cafetera",
      },
    },
  ],
  carbonFootprintTitle: {
    es: "Compensación y conciencia sobre huella de carbono",
    en: "Carbon footprint awareness & compensation",
  },
  carbonFootprintNote: {
    es: "Trabajamos con grupos pequeños, rutas de cercanía en el Quindío, hospedajes con prácticas de ahorro hídrico y eliminación de plásticos de un solo uso durante nuestros recorridos, integrando acciones directas de compensación ecológica en cada programa.",
    en: "We operate with small groups, short-distance regional routes in Quindío, water-conscious lodgings, and zero single-use plastics during our experiences, integrating ecological compensation into every program.",
  },
};

export const ABOUT_PAGE: AboutPageData = {
  heroImage: {
    src: "/images/destino-quindio.jpg",
    alt: "Montañas del Quindío, hogar de Origen Travel Colombia",
  },
  title: {
    es: "Sembramos viajes con sentido desde el corazón de Colombia",
    en: "Planting meaningful journeys from the heart of Colombia",
  },
  manifesto: {
    es: "No vendemos solo viajes, vendemos una transformación personal a través del viaje; el viaje es únicamente el medio.",
    en: "We do not just sell trips, we offer personal transformation through travel; the journey is merely the medium.",
  },
  story: {
    es: "Origen Travel Colombia nace en Armenia, Quindío, con el deseo de mostrar nuestro territorio de una manera íntima, segura y transformadora. Acompañamos especialmente a mujeres que viajan solas y a grupos de bienestar que buscan mucho más que una lista de sitios turísticos: buscan pausa, autenticidad, respeto ambiental y regreso a lo esencial.",
    en: "Origen Travel Colombia was born in Armenia, Quindío, out of a desire to share our homeland in an intimate, safe, and transformative way. We especially accompany solo female travelers and wellness groups seeking far more than a checklist of sights: seeking stillness, authenticity, environmental care, and a return to what is essential.",
  },
  founders: [
    {
      name: "Tatiana Velásquez",
      role: {
        es: "Dirección & Diseño de Experiencias",
        en: "Direction & Experience Design",
      },
      bio: {
        es: "Apasionada por el turismo consciente y el bienestar integral, cuida cada detalle de las rutas para que cada viajera se sienta segura, acompañada e inspirada en el Quindío.",
        en: "Passionate about conscious travel and holistic well-being, curating every detail so each traveler feels safe, supported, and inspired in Quindío.",
      },
      photo: {
        src: "/images/exp-quindio-mujeres.jpg",
        alt: "Experiencias lideradas en el Quindío",
      },
    },
    {
      name: "Erika Mejia",
      role: {
        es: "Dirección & Alianzas Territoriales",
        en: "Direction & Local Partnerships",
      },
      bio: {
        es: "Conecta a Origen Travel Colombia con anfitriones auténticos, reservas naturales y comunidades cafeteras comprometidas con la hospitalidad sostenible.",
        en: "Connects Origen Travel Colombia with authentic hosts, nature reserves, and coffee communities committed to sustainable hospitality.",
      },
      photo: {
        src: "/images/destino-quindio.jpg",
        alt: "Alianzas territoriales en el Eje Cafetero",
      },
    },
  ],
};

/**
 * Testimonios reales (vacío por defecto: NO inventar reseñas).
 * Cuando tengan reseñas reales verificadas, agrégalas aquí y la sección aparecerá en Home.
 */
export const TESTIMONIALS: Testimonial[] = [];

/**
 * Marcas aliadas y certificaciones (vacío hasta confirmar logos/alianzas).
 */
export const PARTNERS: Partner[] = [];
