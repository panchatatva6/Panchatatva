"use client";

import { browserSupabase } from "@/lib/supabase";
import { dummyProperties, dummyProjects, dummyNews, dummyAgents, dummyTestimonials } from "@/lib/dummy";

const KEYS = {
  properties: "pancha_admin_properties",
  projects: "pancha_admin_projects",
  news: "pancha_admin_news",
  agents: "pancha_admin_agents",
  testimonials: "pancha_admin_testimonials",
} as const;

export type AdminCollection = keyof typeof KEYS;

const SEED: Record<AdminCollection, unknown[]> = {
  properties: dummyProperties,
  projects: dummyProjects,
  news: dummyNews,
  agents: dummyAgents,
  testimonials: dummyTestimonials,
};

export function isLive(): boolean {
  return typeof window !== "undefined" && !!browserSupabase();
}

function readLocal<T>(key: AdminCollection): T[] {
  try {
    const raw = window.localStorage.getItem(KEYS[key]);
    if (!raw) return [...(SEED[key] as T[])];
    return JSON.parse(raw) as T[];
  } catch {
    return [...(SEED[key] as T[])];
  }
}

function writeLocal<T>(key: AdminCollection, rows: T[]) {
  window.localStorage.setItem(KEYS[key], JSON.stringify(rows));
}

export async function fetchRows<T>(key: AdminCollection, table: string): Promise<T[]> {
  const supabase = browserSupabase();
  if (supabase) {
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as T[];
  }
  return readLocal<T>(key);
}

export async function saveRow<T extends { id: string | number }>(key: AdminCollection, table: string, row: T): Promise<void> {
  const supabase = browserSupabase();
  if (supabase) {
    const record = row as Record<string, unknown>;
    const { id, ...rest } = record;
    const existing = await supabase.from(table).select("id").eq("id", id).maybeSingle();
    if (existing.data) {
      const { error } = await supabase.from(table).update(rest).eq("id", id);
      if (error) throw new Error(error.message);
    } else {
      const { error } = await supabase.from(table).insert(record);
      if (error) throw new Error(error.message);
    }
    return;
  }
  const rows = readLocal<T>(key);
  const idx = rows.findIndex((r) => String((r as { id: string | number }).id) === String(row.id));
  if (idx >= 0) rows[idx] = row;
  else rows.unshift(row);
  writeLocal(key, rows);
}

export async function deleteRow(key: AdminCollection, table: string, id: string | number): Promise<void> {
  const supabase = browserSupabase();
  if (supabase) {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const rows = readLocal<{ id: string | number }>(key).filter((r) => String(r.id) !== String(id));
  writeLocal(key, rows as never);
}

export function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}
