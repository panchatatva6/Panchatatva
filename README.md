# Pancha Tatva — Next.js CMS

Dynamic, CMS-driven rebuild of the Pancha Tatva real-estate site (Mauritius). Built with **Next.js 16 (App Router) + TypeScript + Supabase**, reusing the existing hand-written CSS.

Docs: [Architecture](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md)

## Stack

- Next.js 16.3 (App Router, Turbopack), React 19, TypeScript
- Supabase (Postgres) — optional; without env keys the site runs in **demo mode** with bundled dummy data
- No Tailwind — existing `css/style.css` ported verbatim into `src/app/globals.css`
- `@supabase/supabase-js` for server + client data access
- Vitest + Testing Library for unit/component tests

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint         # eslint
npm test             # vitest (single run)
npm run test:watch   # vitest (watch mode)
```

## Enabling Supabase

1. Copy `.env.example` → `.env.local` and add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. Run `supabase/schema.sql` then `supabase/seed.sql` in your Supabase project's SQL editor (or `supabase db push` + `supabase db seed`).
3. Restart `npm run dev`. The site now reads/writes live data; the CMS becomes fully functional.

Without `.env.local`, every page falls back to `src/lib/dummy.ts` and the admin CMS saves to `localStorage` (demo mode, browser-local only).

## Structure

```
src/
  app/                  # App Router pages (public + /admin CMS)
    page.tsx            # Home
    properties/         # Listing + filters + [slug] detail
    projects/ news/     # Collections + detail
    about/ resources/ contact/   # Static content pages
    [slug]/             # CMS content pages (privacy, terms, cookies)
    admin/              # CMS: dashboard, CRUD for all collections,
                        # messages, site settings, content pages
  components/           # UI components (Navbar, HeroSlider, cards, forms…)
  lib/
    types.ts            # Domain types
    dummy.ts            # Offline fallback dataset + priceLabel
    queries.ts          # safeQuery + React.cache getters (Supabase or fallback)
    supabase.ts         # Server singleton / browser factory / configured flag
    adminStore.ts       # Client CRUD (Supabase or localStorage demo)
    slugify.ts          # Diacritics-aware slug generation
    sorting.ts          # Pure sortProperties() used by /properties
  test/setup.tsx        # Vitest/jsdom harness
docs/                   # Architecture, database, testing, security
```

See `docs/ARCHITECTURE.md` for the demo/live data flow and caching strategy.

## Data model

Tables (see `supabase/schema.sql`): `properties`, `projects`, `news`, `agents`, `testimonials`, `areas`, `site_settings` (single row), `content_pages`, `contact_requests`, `subscribers`.

RLS is enabled on all tables. Public roles can read content and insert into `contact_requests`/`subscribers`; **no anon writes elsewhere**. Prices are nullable (`numeric default null`) and render as **POA**. Regions use a canonical set: `North Coast`, `East Coast`, `South Coast`, `West Coast`, `Central Mauritius`. See `docs/DATABASE.md`.

> ⚠️ The admin CMS is currently **unauthenticated** — demo mode writes to `localStorage`; in live mode mutations are rejected by RLS. An auth rework (middleware guard + server-side API + service-role key) is a known gap. See `docs/SECURITY.md`.

## Notes

- All listing prices, stats and contact numbers are demo data — replace via the CMS.
- The old static site remains untouched in the parent directory as reference.
