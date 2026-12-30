import { cache } from "react";
import { supabase, isSupabaseConfigured, supabaseImageUrl } from "./supabase";
import {
  dummyAgents,
  dummyAreas,
  dummyNews,
  dummyPages,
  dummyProjects,
  dummyProperties,
  dummyRegions,
  dummySettings,
  dummyTestimonials,
} from "./dummy";
import type {
  Agent,
  Area,
  ContentPage,
  NewsItem,
  Project,
  Property,
  SiteSettings,
  Testimonial,
} from "./types";

function img(path: string | null | undefined): string {
  if (!path) return "";
  if (/^https?:\/\//.test(path) || path.startsWith("/img/")) return path;
  const resolved = supabaseImageUrl(path);
  return resolved || "";
}

/**
 * Runs a Supabase query, returning the fallback dataset when Supabase is
 * unconfigured, errors, or returns nothing. Failures are logged so a live
 * outage is never silently masked by demo data.
 */
async function safeQuery<T>(fn: () => Promise<{ data: T | null; error: unknown }>, fallback: T, label: string): Promise<T> {
  if (!isSupabaseConfigured()) return fallback;
  try {
    const { data, error } = await fn();
    if (error) {
      console.error(`[db] ${label} failed:`, error);
      return fallback;
    }
    if (data == null) {
      console.warn(`[db] ${label} returned no data; using fallback.`);
      return fallback;
    }
    return data;
  } catch (err) {
    console.error(`[db] ${label} threw:`, err);
    return fallback;
  }
}

async function run<T>(builder: () => Promise<{ data: T[] | null; error: unknown }>, fallback: T[], label: string): Promise<T[]> {
  return safeQuery(builder, fallback, label).then((rows) => {
    if (!rows || rows.length === 0) {
      console.warn(`[db] ${label} returned no rows; using fallback.`);
      return fallback;
    }
    return rows;
  });
}

export const getProperties = cache(async (): Promise<Property[]> => {
  const rows = await run(
    async () => {
      const result = await supabase!.from("properties").select("*").order("created_at", { ascending: false });
      return { data: result.data as Property[] | null, error: result.error };
    },
    dummyProperties,
    "properties"
  );
  return rows.map((p) => ({ ...p, image: img(p.image), gallery: (p.gallery ?? []).map(img) }));
});

export async function getFeaturedProperties(limit = 3): Promise<Property[]> {
  let rows: Property[];
  if (isSupabaseConfigured()) {
    const result = await supabase!.from("properties").select("*").eq("featured", true).limit(limit * 4);
    if (result.error) {
      console.error("[db] featured properties failed:", result.error);
      rows = dummyProperties;
    } else {
      rows = (result.data as Property[] | null) ?? [];
    }
    if (!rows.length) rows = dummyProperties;
  } else {
    rows = dummyProperties;
  }
  const mapped = rows.map((p) => ({ ...p, image: img(p.image), gallery: (p.gallery ?? []).map(img) }));
  const featured = mapped.filter((p) => p.featured);
  return (featured.length ? featured : mapped).slice(0, limit);
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const fallback = dummyProperties.find((p) => p.slug === slug) ?? null;
  if (!isSupabaseConfigured()) return fallback;
  const { data, error } = await supabase!.from("properties").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) {
    if (error) console.error(`[db] property "${slug}" failed:`, error);
    return fallback;
  }
  return { ...(data as Property), image: img(data.image), gallery: (data.gallery ?? []).map(img) };
}

export const getProjects = cache(async (): Promise<Project[]> => {
  const rows = await run(
    async () => {
      const result = await supabase!.from("projects").select("*").order("created_at", { ascending: false });
      return { data: result.data as Project[] | null, error: result.error };
    },
    dummyProjects,
    "projects"
  );
  return rows.map((p) => ({ ...p, image: img(p.image) }));
});

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  let rows: Project[];
  if (isSupabaseConfigured()) {
    const result = await supabase!.from("projects").select("*").eq("featured", true).limit(limit * 4);
    if (result.error) {
      console.error("[db] featured projects failed:", result.error);
      rows = dummyProjects;
    } else {
      rows = (result.data as Project[] | null) ?? [];
    }
    if (!rows.length) rows = dummyProjects;
  } else {
    rows = dummyProjects;
  }
  const mapped = rows.map((p) => ({ ...p, image: img(p.image) }));
  const featured = mapped.filter((p) => p.featured);
  return (featured.length ? featured : mapped).slice(0, limit);
}

export const getNews = cache(async (): Promise<NewsItem[]> => {
  const rows = await run(
    async () => {
      const result = await supabase!.from("news").select("*").order("date", { ascending: false });
      return { data: result.data as NewsItem[] | null, error: result.error };
    },
    dummyNews,
    "news"
  );
  return rows.map((n) => ({ ...n, image: img(n.image) }));
});

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const fallback = dummyNews.find((n) => n.slug === slug) ?? null;
  if (!isSupabaseConfigured()) return fallback;
  const { data, error } = await supabase!.from("news").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) {
    if (error) console.error(`[db] news "${slug}" failed:`, error);
    return fallback;
  }
  return { ...(data as NewsItem), image: img(data.image) };
}

export const getAgents = cache(async (): Promise<Agent[]> => {
  const rows = await run(
    async () => {
      const result = await supabase!.from("agents").select("*").order("sort_order", { ascending: true });
      return { data: result.data as Agent[] | null, error: result.error };
    },
    dummyAgents,
    "agents"
  );
  return rows.map((a) => ({ ...a, image: img(a.image) }));
});

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  return run(
    async () => {
      const result = await supabase!.from("testimonials").select("*").order("created_at", { ascending: true });
      return { data: result.data as Testimonial[] | null, error: result.error };
    },
    dummyTestimonials,
    "testimonials"
  );
});

export const getAreas = cache(async (): Promise<Area[]> => {
  return run(
    async () => {
      const result = await supabase!
        .from("areas")
        .select("*")
        .order("region", { ascending: true })
        .order("sort_order", { ascending: true });
      return { data: result.data as Area[] | null, error: result.error };
    },
    dummyAreas,
    "areas"
  );
});

export async function getRegions(): Promise<string[]> {
  const areas = await getAreas();
  const regions = Array.from(new Set(areas.map((a) => a.region)));
  return regions.length ? regions : dummyRegions;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return dummySettings;
  try {
    const { data, error } = await supabase!.from("site_settings").select("*");
    if (error || !data || data.length === 0) {
      if (error) console.error("[db] site_settings failed:", error);
      return dummySettings;
    }
    const row = data[0];
    const arr = <T>(v: T[] | null | undefined, fb: T[]): T[] => (v && v.length ? v : fb);
    return {
      site_name: row.site_name ?? dummySettings.site_name,
      tagline: row.tagline ?? dummySettings.tagline,
      phone: row.phone ?? dummySettings.phone,
      email: row.email ?? dummySettings.email,
      address: row.address ?? dummySettings.address,
      whatsapp: row.whatsapp ?? dummySettings.whatsapp,
      hero_slides: arr(row.hero_slides as SiteSettings["hero_slides"], dummySettings.hero_slides),
      services: arr(row.services as SiteSettings["services"], dummySettings.services),
      stats: arr(row.stats as SiteSettings["stats"], dummySettings.stats),
      values: arr(row.values as SiteSettings["values"], dummySettings.values),
      cta: (row.cta as SiteSettings["cta"]) ?? dummySettings.cta,
      socials: (row.socials as SiteSettings["socials"]) ?? dummySettings.socials,
    };
  } catch (err) {
    console.error("[db] site_settings threw:", err);
    return dummySettings;
  }
}

export async function getContentPage(slug: string): Promise<ContentPage | null> {
  const fallback = dummyPages[slug] ?? null;
  if (!isSupabaseConfigured()) return fallback;
  const { data, error } = await supabase!.from("content_pages").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) {
    if (error) console.error(`[db] content_page "${slug}" failed:`, error);
    return fallback;
  }
  return data as ContentPage;
}
