## Mock API (json-server)

```bash
npm run server
```

Uses json-server **0.17.4** with `routes.json` so `/api/`* paths rewrite to `db.json` resources. json-server **1.x** removed the `--routes` CLI flag; use the pinned devDependency, not a global `json-server@1`.

```bash
json-server --watch db.json --port 4000 --routes routes.json
```

netlify connects with your local json-server
https://traianalex.netlify.app

## Cloudflare API (my-server)

Endpoints migrated off json-server use `VITE_CF_API_URL` (`https://my-server.traian.workers.dev`) with the same `/api/*` paths. `VITE_API_URL` still points at json-server for the remaining demos. `.env.production` provides `VITE_CF_API_URL` for production builds.

Migrated:

- `src/pocs/hooks/useHookNotesApp/notesApi.ts` (`/api/notes`, `/api/notes/:id`)
- `src/pocs/hooks/useHookParallelDashboard/noteDashboardApi.ts` (`/api/notes/:id`, `/api/notes/:id/comments`, `/api/notes/:id/stats`, `/api/notes/:id/related`)
- `src/pocs/hooks/useHookProgressiveApp/noteApi.ts` (`/api/notes/:id`, `/api/notes/:id/comments`, `/api/notes/:id/related`)
- `src/apps/todos/todo1/hooks/useTodosData.ts` (`/api/todos`)
- Speakers app (`/api/speakers`): `useSpeakersData.ts`, `Home.tsx`, `FavoriteSpeakerUpdate.tsx`, `SpeakerList.tsx`

## Reqres proxy (auth POC)

API and avatar URLs use `/reqres/*` (same origin). Proxied to `https://reqres.in` via:

- **Dev /** `vite preview`: `vite.config.js` `server` and `preview` proxy
- **Netlify**: `netlify.toml` redirect (status 200)

pkill -f "npm run dev" || pkill -f "vite" || echo "No development server processes found"
