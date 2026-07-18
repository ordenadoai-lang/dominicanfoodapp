<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

DominicanFood App is a single Next.js (App Router) service. Standard commands live in `package.json` (`dev`, `build`, `start`, `lint`, `typecheck`); see `README.md` for the project overview.

Non-obvious notes:

- This is Next.js 16 with React 19. In pages/layouts, `params` and `searchParams` are Promises and must be awaited (see `node_modules/next/dist/docs/`).
- `next build` uses Turbopack. If a build cache gets into a bad state, remove `.next` and rebuild.
- The dev server binds to port 3000. Run `pnpm dev` and open http://localhost:3000. Start it in a persistent tmux session so it survives across commands.
- Data currently comes from clearly fictional demo data in `src/data/demo`, read only through `src/lib/data/restaurants.ts`. Supabase is not wired up yet; there are no required env vars or external services to run the app locally.
- Search (`/search`) is server-rendered on demand; restaurant and city pages are statically generated from the demo data via `generateStaticParams`.
- Robots/sitemap gate indexing behind `NEXT_PUBLIC_ALLOW_INDEXING=true`; by default (dev) the site is set to non-indexable so fictional data is never indexed.
