# DominicanFood App

Web-first directory for discovering Dominican restaurants, bakeries, cafés, food
trucks, pica pollos, caterers, and other Dominican food businesses.

> Dominican food, wherever you are.

DominicanFood App helps consumers **discover** Dominican food businesses and
directs them to each restaurant's **best available official channel**. It is not
a delivery marketplace.

## Tech stack

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS
- Supabase / PostgreSQL (planned; not required for the consumer MVP)
- Server Components by default; Client Components only for interaction

## Getting started

```bash
pnpm install
pnpm dev
```

The app runs at http://localhost:3000.

### Scripts

- `pnpm dev` — start the development server
- `pnpm build` — production build
- `pnpm start` — run the production build
- `pnpm lint` — ESLint
- `pnpm typecheck` — TypeScript type checking

## Project structure

```
src/
  app/            # App Router routes (home, search, restaurant, city, submit)
  components/     # layout, search, restaurants, forms, ui
  lib/            # actions (primary-action logic), data, search, analytics, seo, validation
  types/          # domain types
  data/demo/      # clearly fictional development data
```

## Data

All restaurants shipped in `src/data/demo` are **clearly fictional** and exist
only for development. They must never be indexed in production.

Set `NEXT_PUBLIC_ALLOW_INDEXING=true` (and `NEXT_PUBLIC_SITE_URL`) only when the
deployment serves real, verified content.
