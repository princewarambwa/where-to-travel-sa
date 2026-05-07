export type Persona = "budget" | "luxury" | "business" | "family" | "adventure";

export const personas: { id: Persona; emoji: string; label: string }[] = [
  { id: "budget", emoji: "💰", label: "Budget" },
  { id: "luxury", emoji: "✨", label: "Luxury" },
  { id: "business", emoji: "💼", label: "Business" },
  { id: "family", emoji: "👨‍👩‍👧", label: "Family" },
  { id: "adventure", emoji: "🥾", label: "Adventure" },
];

export type PersonaTip = Record<Persona, string>;

export type POI = {
  id: string;
  name: string;
  category:
    | "landmark"
    | "beach"
    | "viewpoint"
    | "food"
    | "stay"
    | "neighbourhood"
    | "wildlife"
    | "wine"
    | "art";
  lat: number;
  lng: number;
  blurb: string;
  price?: string;
  duration?: string;
  insider?: string;
  image?: string;
};

export type Neighbourhood = {
  name: string;
  vibe: string;
  goodFor: string[];
  avoid?: string;
};

export type Article = {
  title: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
};

export type City = {
  slug: string;
  name: string;
  province: string;
  tagline: string;
  hero: string;
  heroAlt: string;
  coordinates: { lat: number; lng: number; zoom: number };
  meta: {
    bestTime: string;
    dailyBudget: string;
    airport: string;
    language: string;
    currency: string;
  };
  intro: string;
  overview: PersonaTip;
  safety: {
    daytime: number;
    night: number;
    tourist: number;
    tips: PersonaTip;
  };
  transport: PersonaTip;
  food: PersonaTip;
  activities: PersonaTip;
  stay: PersonaTip;
  neighbourhoods: Neighbourhood[];
  pois: POI[];
  articles: Article[];
  signatureExperience: {
    title: string;
    blurb: string;
    image: string;
  };
};
