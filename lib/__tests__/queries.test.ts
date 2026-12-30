import { beforeEach, describe, expect, it, vi } from "vitest";
import { dummyProperties, dummyNews, dummySettings } from "../dummy";

const h = vi.hoisted(() => {
  const state = {
    configured: false,
    rows: [] as Record<string, unknown>[],
    error: null as unknown | null,
  };

  function build(clientRows: Record<string, unknown>[]): {
    data: unknown[];
    error: unknown;
    select: () => ReturnType<typeof build>;
    order: (col: string, opts?: { ascending?: boolean }) => ReturnType<typeof build>;
    eq: (col: string, val: unknown) => ReturnType<typeof build>;
    limit: (n: number) => ReturnType<typeof build>;
    maybeSingle: () => Promise<{ data: unknown; error: unknown }>;
    then: (resolve: (v: { data: unknown[]; error: unknown }) => void) => void;
  } {
    const node = {
      data: [...clientRows],
      error: state.error,
      select: () => node,
      order: (col: string, opts?: { ascending?: boolean }) => {
        if (state.error) return node;
        node.data = [...node.data].sort((a, b) => {
          const av = a[col];
          const bv = b[col];
          const cmp = String(av).localeCompare(String(bv));
          return opts?.ascending === false ? -cmp : cmp;
        });
        return node;
      },
      eq: (col: string, val: unknown) => {
        if (state.error) return node;
        node.data = node.data.filter((r) => r[col] === val);
        return node;
      },
      limit: (n: number) => {
        node.data = node.data.slice(0, n);
        return node;
      },
      maybeSingle: (): Promise<{ data: unknown; error: unknown }> =>
        new Promise((resolve) => {
          resolve({ data: node.data[0] ?? null, error: state.error });
        }),
      then: (resolve: (v: { data: unknown[]; error: unknown }) => void) =>
        resolve({ data: node.data, error: state.error }),
    };
    return node;
  }

  const client = {
    from: () => build(state.rows as Record<string, unknown>[]),
  };

  return { state, client };
});

vi.mock("@/lib/supabase", () => ({
  supabase: h.client as never,
  isSupabaseConfigured: () => h.state.configured,
  supabaseImageUrl: (path: string) => `https://cdn.example/${path}`,
}));

import { getFeaturedProperties, getNews, getProperties, getPropertyBySlug, getSiteSettings } from "../queries";

describe("queries", () => {
  beforeEach(() => {
    h.state.configured = false;
    h.state.rows = [];
    h.state.error = null;
  });

  describe("unconfigured (demo mode)", () => {
    it("returns dummy properties for getProperties", async () => {
      const rows = await getProperties();
      expect(rows.length).toBe(dummyProperties.length);
    });

    it("returns dummy news for getNews", async () => {
      const rows = await getNews();
      expect(rows.length).toBe(dummyNews.length);
    });

    it("returns the dummy settings row", async () => {
      const settings = await getSiteSettings();
      expect(settings.site_name).toBe(dummySettings.site_name);
    });

    it("finds a property by slug from dummy data", async () => {
      const p = await getPropertyBySlug("bayside");
      expect(p?.slug).toBe("bayside");
    });

    it("returns null for an unknown slug", async () => {
      expect(await getPropertyBySlug("does-not-exist")).toBeNull();
    });

    it("serves at most the requested number of featured properties", async () => {
      const rows = await getFeaturedProperties(3);
      expect(rows.length).toBeLessThanOrEqual(3);
      expect(rows.length).toBeGreaterThan(0);
    });
  });

  describe("configured (live mode)", () => {
    beforeEach(() => {
      h.state.configured = true;
    });

    it("maps image paths through the storage URL resolver", async () => {
      h.state.rows = [{ ...dummyProperties[0], image: "photo.jpg", gallery: ["a.jpg", "b.jpg"] }];
      const rows = await getProperties();
      expect(rows[0].image).toBe("https://cdn.example/photo.jpg");
      expect(rows[0].gallery[0]).toBe("https://cdn.example/a.jpg");
    });

    it("keeps already-absolute /img/ paths untouched", async () => {
      h.state.rows = [{ ...dummyProperties[0], image: "/img/banner1.jpg", gallery: [] }];
      const rows = await getProperties();
      expect(rows[0].image).toBe("/img/banner1.jpg");
    });

    it("falls back to dummy data when the query errors", async () => {
      h.state.error = { message: "connection refused" };
      const rows = await getProperties();
      expect(rows.length).toBe(dummyProperties.length);
    });

    it("falls back to dummy data when the table is empty", async () => {
      h.state.rows = [];
      const rows = await getProperties();
      expect(rows.length).toBe(dummyProperties.length);
    });

    it("falls back to dummy settings when services/values arrays are empty", async () => {
      h.state.rows = [{ site_name: "Live", hero_slides: [], services: [], stats: [], values: [] }];
      const settings = await getSiteSettings();
      expect(settings.services.length).toBe(dummySettings.services.length);
      expect(settings.values.length).toBe(dummySettings.values.length);
      expect(settings.hero_slides.length).toBe(dummySettings.hero_slides.length);
    });

    it("returns live featured properties from the DB", async () => {
      h.state.rows = [{ ...dummyProperties[0], featured: true }];
      const rows = await getFeaturedProperties(3);
      expect(rows.length).toBe(1);
      expect(rows[0].featured).toBe(true);
    });

    it("fetches a property by slug from the DB", async () => {
      h.state.rows = [{ ...dummyProperties[1] }];
      const p = await getPropertyBySlug(dummyProperties[1].slug);
      expect(p?.slug).toBe(dummyProperties[1].slug);
    });
  });
});
