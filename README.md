# Groove Vault

An offline-first music player. Songs, playlists, and playlist covers stay in the listener's browser in IndexedDB. Catalog search uses Apple's iTunes Search API. Optional Google sign-in, profiles, and private avatars use Supabase directly.

## Local development

```sh
npm install
copy .env.example .env
npm run dev
```

Set the Supabase URL and publishable key in `.env`. Do not commit `.env` or put a service role key in a `VITE_` variable.

## Deploy

This project targets Cloudflare Workers and its free `workers.dev` subdomain. See [DEPLOYMENT.md](DEPLOYMENT.md) for setup, environment variables, and redeploy steps.

## Project map

- `src/routes/` — TanStack file routes and app shell
- `src/components/player/` — playback, browsing, and account UI
- `src/components/ui/` — shared UI components
- `src/integrations/supabase/` — Supabase auth and client setup
- `src/lib/` — catalog, IndexedDB, image, and utility code
- `src/test/` — existing unit and routing tests
- `public/` — static site files
