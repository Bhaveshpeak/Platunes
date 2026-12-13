<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Music player
- Songs and playlists live in the browser's IndexedDB (src/lib/music-db.ts): music stays on the device and plays offline, no backend.
- Player state is one React context (src/components/player/use-player.tsx) holding a single Audio element; queue/shuffle/repeat rules are pure functions in music-db.ts with tests in src/test/music-db.test.ts.
- Catalog browse/search and song recognition use Apple's keyless iTunes Search API called from the browser first (src/components/player/use-catalog.ts), with the server function in src/lib/catalog.functions.ts only as fallback: Apple rate-limits (429) the shared hosting addresses, and the API allows CORS and needs no developer token; matching rules are pure functions in src/lib/catalog.ts, tested in src/test/music-db.test.ts.
- Sign-in is optional Google sign-in on Lovable Cloud (src/components/player/account.tsx holds the app's only auth listener, the sign-in button and the profile editor): the player must keep working signed out, so no route is gated. Profiles live in public.profiles; avatars are private files in the `avatars` bucket under `<user id>/`, shown via signed URLs, because the workspace blocks public buckets.
- Playlist covers are resized in the browser (src/lib/image.ts) and stored as a data URL on the playlist record in IndexedDB: playlists stay on the device like the songs.
