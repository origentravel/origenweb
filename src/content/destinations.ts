import type { Destination } from "./types";

/**
 * Destinos publicados en la web.
 * El `slug` debe coincidir con `experience.destination.slug` para filtrar experiencias.
 */
export const DESTINATIONS: Destination[] = [
  {
    id: "dest-quindio",
    name: {
      es: "Quindío · Corazón del Eje Cafetero",
      en: "Quindío · Heart of the Coffee Region",
    },
    slug: "quindio",
    region: "eje-cafetero",
    tagline: {
      es: "Parte esencial del Eje Cafetero: fincas con alma, montañas de niebla y café de especialidad",
      en: "Essential heart of Colombia's Coffee Axis: soulful fincas, misty hills & specialty coffee",
    },
    shortDescription: {
      es: "El Quindío, joya del Eje Cafetero colombiano, reúne pueblos de arquitectura tradicional en bahareque, parques temáticos cafeteros, tiendas de café de especialidad y reservas naturales llenas de calma.",
      en: "Quindío, jewel of Colombia's Coffee Axis (Eje Cafetero), brings together traditional bahareque towns, coffee parks, specialty coffee bars, and peaceful nature reserves.",
    },
    heroImage: {
      src: "/images/destino-quindio.jpg",
      alt: "Finca tradicional entre montañas verdes y cafetales en el Quindío, Eje Cafetero",
    },
    order: 1,
  },
  {
    id: "dest-salento-cocora",
    name: {
      es: "Salento & Valle de Cocora",
      en: "Salento & Cocora Valley",
    },
    slug: "salento-cocora",
    region: "eje-cafetero",
    tagline: {
      es: "Palmas de cera al amanecer, calles reales y arquitectura antigua cafetera",
      en: "Wax palms at sunrise, heritage streets & traditional coffee architecture",
    },
    shortDescription: {
      es: "El pueblo más emblemático del Quindío y puerta al Valle de Cocora. Casas de bahareque con balcones coloridos, talleres artesanales y senderos tranquilos entre bosques de palma de cera.",
      en: "Quindío's most iconic heritage town and gateway to Cocora Valley. Traditional bahareque houses with colorful balconies, artisan workshops, and serene wax palm trails.",
    },
    heroImage: {
      src: "/images/hero-cocora.jpg",
      alt: "Valle de Cocora y Salento al amanecer en el Eje Cafetero",
    },
    order: 2,
  },
  {
    id: "dest-salento",
    name: {
      es: "Salento",
      en: "Salento",
    },
    slug: "salento",
    region: "eje-cafetero",
    tagline: {
      es: "Tradición viva, Calle Real y miradores entre montañas",
      en: "Living heritage, Calle Real & mountain viewpoints",
    },
    shortDescription: {
      es: "Recorre a paso lento la Calle Real, sus casonas antiguas cafeteras, tiendas de café de especialidad y miradores naturales rodeados de neblina y aves.",
      en: "Stroll slowly along Calle Real, admire antique coffee-era mansions, specialty coffee houses, and misty mountain viewpoints.",
    },
    heroImage: {
      src: "/images/destino-quindio.jpg",
      alt: "Arquitectura tradicional cafetera en Salento, Quindío",
    },
    order: 3,
  },
  {
    id: "dest-filandia",
    name: {
      es: "Filandia",
      en: "Filandia",
    },
    slug: "filandia",
    region: "eje-cafetero",
    tagline: {
      es: "La Colina Iluminada: balcones coloniales, cestería y bosques nativos",
      en: "The Illuminated Hill: colonial balconies, basketry & native forests",
    },
    shortDescription: {
      es: "Pueblo encantador del Quindío reconocido por su arquitectura antigua cafetera impecablemente conservada, maestros artesanos de cestería en bejuco y reservas naturales con monos aulladores.",
      en: "Charming Quindío town celebrated for impeccably preserved coffee-era architecture, master basket weavers, and native forest reserves.",
    },
    heroImage: {
      src: "/images/exp-quindio-mujeres.jpg",
      alt: "Tradición cafetera y paisaje verde en Filandia, Quindío",
    },
    order: 4,
  },
  {
    id: "dest-buenavista",
    name: {
      es: "Buenavista",
      en: "Buenavista",
    },
    slug: "buenavista",
    region: "eje-cafetero",
    tagline: {
      es: "Mirador natural del Quindío, cafés de altura y calma cordillerana",
      en: "Natural balcony of Quindío, high-altitude coffee & Andean serenity",
    },
    shortDescription: {
      es: "En lo alto de la cordillera en el Eje Cafetero, Buenavista ofrece vistas panorámicas incomparables, arquitectura campesina tradicional y tiendas de café de especialidad con distintos métodos de preparación.",
      en: "Perched high in the Andes of the Coffee Axis, Buenavista offers sweeping panoramic views, traditional rural architecture, and specialty coffee bars with diverse brewing methods.",
    },
    heroImage: {
      src: "/images/destino-quindio.jpg",
      alt: "Paisaje de cordillera y cafetales de altura en Buenavista, Quindío",
    },
    order: 5,
  },
  {
    id: "dest-andes",
    name: {
      es: "Bosques de Niebla Andinos",
      en: "Andean Cloud Forests",
    },
    slug: "bosques-de-niebla",
    region: "andes",
    tagline: {
      es: "Santuarios de altura para respirar silencio y regeneración",
      en: "Highland sanctuaries for deep breath and regeneration",
    },
    shortDescription: {
      es: "Reservas naturales protegidas en la cordillera central colombiana, ideales para caminatas conscientes, baños de bosque y retiros de desconexión.",
      en: "Protected natural reserves in Colombia's Central Cordillera, ideal for mindful hikes, forest bathing, and digital-detox retreats.",
    },
    heroImage: {
      src: "/images/sostenibilidad-naturaleza.jpg",
      alt: "Bosque de niebla andino con arroyo y vegetación nativa",
    },
    order: 6,
  },
];
