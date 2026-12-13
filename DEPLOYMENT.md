# Deploy Groove Vault

This project is configured for Cloudflare Workers with a free `workers.dev` address. The Worker serves the TanStack Start app and its server functions; songs and playlists remain in each listener's browser storage.

## First deploy

1. Install Node.js and npm, then run `npm install` in this folder.
2. Copy `.env.example` to `.env` and fill in the Supabase URL and publishable key. Keep `.env` out of Git.
3. Create a Cloudflare account and enable its `workers.dev` subdomain.
4. Run `npx wrangler login` once, then run `npm run deploy`.
5. In the Supabase Auth URL settings, allow the deployed `https://groove-vault-player.<your-subdomain>.workers.dev` URL. Confirm Google is enabled as a Supabase provider and that its callback URL is configured in Google Cloud.
6. Add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` as Worker runtime variables in Cloudflare. The `VITE_` values are read when the app is built; for Git based builds, provide those two values in the build environment too.

For a local Cloudflare runtime preview, copy `.dev.vars.example` to `.dev.vars`, fill in the Supabase runtime values, then use `npm run preview:worker`. `npm run dev` remains the regular Vite development server.

## Updating the site

Edit the app under `src/`, static files under `public/`, then run `npm run deploy` again. Keep Supabase values in local `.env` or in Cloudflare's settings, never in source files. The publishable key is designed for browser use; never add a Supabase service role key to `VITE_` variables or client code.

## Free plan limits

Cloudflare currently allows up to 100,000 Worker requests per day on its free plan and limits free Worker CPU time to 10 ms per request. Check the current limits before launch if the site becomes busy or server rendering approaches that CPU budget.
