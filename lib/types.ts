export type PropertyType =
  | "Villa"
  | "Apartment"
  | "House"
  | "Penthouse"
  | "Commercial"
  | "Land";

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  location: string;
  region: string;
  price: number | null;
  beds: number;
  baths: number;
  area_sqm: number;
  description: string;
  image: string;
  gallery: string[];
  features: string[];
  status: string;
  featured: boolean;
  created_at: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  region: string;
  price_from: number | null;
  units: number;
  completion: string;
  image: string;
  description: string;
  featured: boolean;
  created_at: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  image: string;
  featured: boolean;
  created_at: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
  bio: string;
  sort_order: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  created_at: string;
}

export interface Area {
  id: string;
  region: string;
  name: string;
  sort_order: number;
}

export interface SiteSettings {
  site_name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  hero_slides: { image: string; kicker: string; title: string; sub: string }[];
  services: { title: string; text: string }[];
  stats: { value: string; label: string }[];
  values: { title: string; text: string }[];
  cta: { title: string; text: string; button: string };
  socials: { facebook: string; instagram: string; whatsapp: string };
}

export interface ContentPage {
  id: string;
  slug: string;
  title: string;
  body_html: string;
  updated_at: string;
}

export interface ContactRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  property: string;
  message: string;
}

export interface Subscriber {
  email: string;
}
