import type { LocalizedValue } from "@/lib/i18n/config";

export interface ImageAsset {
  src: string;
  alt: string;
  caption?: LocalizedValue;
}

export interface SeoData {
  metaTitle?: LocalizedValue;
  metaDescription?: LocalizedValue;
  ogImage?: ImageAsset;
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "tiktok" | "youtube" | "linkedin";
  handle?: string;
  url: string;
}

export interface SiteSettings {
  brandName: string;
  whatsappNumber: string;
  whatsappDefaultMessage: LocalizedValue;
  phone: string;
  email: string;
  addressArmenia: string;
  socialLinks: SocialLink[];
  legalInfo: {
    businessName: string;
    rnt: string;
    nit: string;
    sustainabilityPolicyUrl?: string | null;
    childProtectionNotice: LocalizedValue;
  };
  seo?: SeoData;
}

export interface EssencePillar {
  title: LocalizedValue;
  description: LocalizedValue;
  iconName: "leaf" | "sprout" | "heart" | "compass" | "mapPin" | "sparkles";
}

export interface HomePageData {
  hero: {
    mediaType?: "image" | "video";
    bannerImage: ImageAsset;
    videoUrl?: string;
    eyebrow?: LocalizedValue;
    headline: LocalizedValue;
    headlineEmphasis?: LocalizedValue;
    subtitle: LocalizedValue;
    ctaLabel: LocalizedValue;
    ctaHref?: string;
  };
  essenceSectionTitle: LocalizedValue;
  essenceManifesto: LocalizedValue;
  essencePillars: EssencePillar[];
  featuredTitle: LocalizedValue;
  featuredSubtitle: LocalizedValue;
  purposeSection: {
    title: LocalizedValue;
    quote?: LocalizedValue;
    story: LocalizedValue;
    image: ImageAsset;
  };
  trustBanner?: {
    title: LocalizedValue;
    description: LocalizedValue;
    highlights: LocalizedValue[];
  };
}

export interface Destination {
  id: string;
  name: LocalizedValue;
  slug: string;
  region:
    | "eje-cafetero"
    | "andes"
    | "caribe"
    | "pacifico"
    | "amazonia"
    | "internacional";
  tagline?: LocalizedValue;
  shortDescription: LocalizedValue;
  heroImage: ImageAsset;
  order: number;
}

export interface ItineraryDay {
  dayNumber: number;
  title: LocalizedValue;
  description: LocalizedValue;
}

export interface Experience {
  id: string;
  title: LocalizedValue;
  slug: string;
  destination: {
    id: string;
    name: LocalizedValue;
    slug: string;
    region: string;
  };
  categories: string[];
  audienceFocus?: LocalizedValue;
  durationLabel: LocalizedValue;
  durationDays: number;
  immersionLevel: "suave" | "moderada" | "profunda";
  isFeatured: boolean;
  coverImage: ImageAsset;
  gallery: ImageAsset[];
  summary: LocalizedValue;
  itinerary: ItineraryDay[];
  included: LocalizedValue[];
  notIncluded: LocalizedValue[];
  recommendations?: LocalizedValue;
  priceFrom?: number | null;
  currency?: "COP" | "USD";
  whatsappCustomMessage?: LocalizedValue;
  seo?: SeoData;
}

export interface Testimonial {
  id: string;
  travelerName: string;
  originCountry?: string;
  experienceTitle?: LocalizedValue;
  quote: LocalizedValue;
  rating?: number;
  avatar?: ImageAsset;
}

export interface Partner {
  id: string;
  name: string;
  logo: ImageAsset;
  category?: string;
  url?: string;
}

export interface SustainabilityPageData {
  heroImage: ImageAsset;
  title: LocalizedValue;
  intro: LocalizedValue;
  commitments: {
    title: LocalizedValue;
    description: LocalizedValue;
    metricLabel?: LocalizedValue;
    image: ImageAsset;
  }[];
  carbonFootprintTitle: LocalizedValue;
  carbonFootprintNote: LocalizedValue;
  seo?: SeoData;
}

export interface AboutPageData {
  heroImage: ImageAsset;
  title: LocalizedValue;
  manifesto: LocalizedValue;
  story: LocalizedValue;
  founders: {
    name: string;
    role: LocalizedValue;
    bio: LocalizedValue;
    photo: ImageAsset;
  }[];
  seo?: SeoData;
}
