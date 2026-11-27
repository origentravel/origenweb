import type { Destination } from "./types";

/**
 * Destinos publicados en la web.
 * El `slug` debe coincidir con `experience.destination.slug` para filtrar experiencias.
 */
export const DESTINATIONS: Destination[] = [
  {
    id: "dest-quindio",
    name: {
      es: "Quindío & Corazón Cafetero",
      en: "Quindío & Coffee Heartland",
    },
    slug: "quindio",
    region: "eje-cafetero",
    tagline: {
      es: "Montañas de niebla, fincas con alma y calma entre cafetales",
      en: "Misty mountains, soulful fincas, and serenity among coffee hills",
    },
    shortDescription: {
      es: "Nuestro territorio de origen. Un refugio verde entre palmas de cera, aguas cristalinas y familias anfitrionas donde el tiempo vuelve a su ritmo natural.",
      en: "Our homeland. A lush refuge of wax palms, clear mountain streams, and welcoming local families where time returns to its natural rhythm.",
    },
    heroImage: {
      src: "/images/destino-quindio.jpg",
      alt: "Finca tradicional entre montañas verdes y cafetales en el Quindío",
    },
    order: 1,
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
    order: 2,
  },
  {
    id: "dest-cocora",
    name: {
      es: "Salento & Valle de Cocora",
      en: "Salento & Cocora Valley",
    },
    slug: "salento-cocora",
    region: "eje-cafetero",
    tagline: {
      es: "Más allá de la postal: senderos secretos al amanecer",
      en: "Beyond the postcard: quiet trails at sunrise",
    },
    shortDescription: {
      es: "Recorridos en horarios tranquilos junto a guías locales para contemplar el bosque de palma de cera desde la calma y el respeto ecológico.",
      en: "Early-morning routes led by local guides to experience the wax palm forest in stillness and ecological respect.",
    },
    heroImage: {
      src: "/images/hero-cocora.jpg",
      alt: "Valle de Cocora al amanecer con palmas de cera y niebla dorada",
    },
    order: 3,
  },
];
