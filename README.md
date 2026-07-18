# DominicanFood App

Web-first directory for discovering Dominican restaurants, bakeries, cafés, food trucks, and other Dominican food businesses in the United States.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase/PostgreSQL (planned)
- Vercel deployment

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## Environment

- `NEXT_PUBLIC_SITE_URL` — canonical site URL for metadata
- `NEXT_PUBLIC_ALLOW_DEMO_INDEXING` — set to `true` only when demo pages should be indexed in production

## Foundation phase note

This repository currently uses fictional demo data behind a typed repository interface. Supabase persistence, authentication, claim flows, and admin tools are not connected yet.
