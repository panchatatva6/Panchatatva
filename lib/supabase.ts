import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(url && anonKey && url.startsWith("https://") && !url.includes("your-project"));
}

function makeClient() {
  if (!isSupabaseConfigured()) return null;
  return createClient(url as string, anonKey as string, {
    auth: { persistSession: true, autoRefreshToken: true },
  });
}

/** Server-side singleton client. Returns null when env vars are not configured. */
export const supabase = makeClient();

/** Browser client used by client components (admin, forms). Same behaviour. */
export function browserSupabase() {
  return makeClient();
}

export function supabaseImageUrl(path: string): string {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  if (!url || url.includes("your-project")) return "";
  return `${url}/storage/v1/object/public/images/${path.replace(/^\//, "")}`;
}
