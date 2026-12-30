<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project commands

Run these from `panchatatva-web/`:

```bash
npm test            # vitest (single run) — verify before finishing work
npm run test:watch  # vitest (watch mode)
npm run lint        # eslint
npm run build       # next build — runs TypeScript type-check too
```

`npm test` + `npm run lint` + `npm run build` all pass on the committed baseline. Type-check happens under `next build`; keep test fakes (e.g. the fake Supabase client in `queries.test.ts`, generic `fetchRows`) explicitly typed or the build fails.

## Project context

- **Demo/live mode**: without `NEXT_PUBLIC_SUPABASE_URL`/`ANON_KEY`, pages fall back to `src/lib/dummy.ts` and the admin CMS uses `localStorage` (`src/lib/adminStore.ts`). Never commit real keys.
- **RLS**: all tables have RLS; anon can only read content and insert into `contact_requests`/`subscribers`. Admin mutations are blocked in live mode — `/admin` is demo-only until the auth rework in `docs/SECURITY.md`.
- **POA prices**: `price`/`price_from` are nullable; blank/zero renders as "POA" and sorts last.
- **Regions**: canonical set is `North Coast`, `East Coast`, `South Coast`, `West Coast`, `Central Mauritius` — keep dummy data, seeds, and tests aligned.
- **Caching**: getters use `React.cache()`; public pages use `revalidate = 60`.

