# Architecture

## Overview

Pancha Tatva is a CMS-driven rebuild of a Mauritian real-estate site. It is a Next.js 16 App Router application (Turbopack) that reuses the original hand-written CSS (`css/style.css` → `src/app/globals.css`). Data access is layered so the app works fully offline with bundled dummy data and switches to Supabase automatically when configured.

## Demo vs live mode

- **Demo mode** (default): no `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` env vars. Every getter falls back to `src/lib/dummy.ts`; the admin CMS persists to `localStorage` via `src/lib/adminStore.ts`.
- **Live mode**: with env vars present, the same getters query Supabase and the CMS writes to Postgres.

The switch is decided by `isSupabaseConfigured()` in `src/lib/supabase.ts` (browser-safe singleton + factory). `src/lib/queries.ts` wraps all reads in `safeQuery`, which:
- returns dummy data when Supabase is unconfigured, throws/errors, or returns `null`
- logs `[db]` failures to the console (no silent masking)
- runs `featured=true` filters on the SQL side

## Data flow

```
Pages (app/)  →  lib/queries.ts getters  →  supabase.ts / dummy.ts
Forms (client) →  supabase.ts (browserSupabase) or adminStore.ts (localStorage)
Admin pages    →  adminStore.ts CRUD  →  Supabase or localStorage
```

### Caching

- Getters are wrapped in `React.cache()` for request-scoped deduplication.
- Public pages use `export const revalidate = 60` (home, about, projects, news, news/[slug], contact, resources, [slug], properties/[slug]) instead of `force-dynamic`; only `/properties` and admin routes are dynamic on demand.

## Structure

```
src/
  app/                  # App Router pages (public + /admin CMS)
    page.tsx            # Home
    properties/         # Listing + filters + [slug] detail
    projects/ news/     # Collections + detail
    about/ resources/ contact/   # Content pages
    [slug]/             # CMS content pages (privacy, terms, cookies)
    admin/              # CMS: dashboard, CRUD, messages, settings, pages
  components/           # UI components (Navbar, HeroSlider, cards, forms, admin/…)
  lib/
    types.ts            # Domain types
    dummy.ts            # Offline fallback dataset + priceLabel
    queries.ts          # safeQuery + React.cache getters
    supabase.ts         # Server singleton / browser factory / configured flag
    adminStore.ts       # Client CRUD (Supabase or localStorage demo)
    slugify.ts          # Slug generation (diacritics-aware)
    sorting.ts          # Pure sortProperties() used by /properties
  test/setup.tsx        # Vitest/jsdom harness
```

## Key behaviours worth noting

- Prices are `numeric default null`; `priceLabel()` renders "POA" for `0`, negative, or `null` values. Sorting treats POA as +∞ (always last in ascending).
- Regions use a canonical set: `North Coast`, `East Coast`, `South Coast`, `West Coast`, `Central Mauritius`. `dummy.ts` normalises to these.
- Admin forms save blank/zero prices as `null` so POA survives the CMS round-trip.
