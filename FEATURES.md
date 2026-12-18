# Accepted features

No cards accepted yet. Record evidence here after human review.

## Shared decisions

- Stack: Node.js 22.12+, React, Vite, Vitest with Testing Library (jsdom).
- Source lives in `src/`; tests sit next to the code as `src/**/*.test.{js,jsx}`.
- Map: Leaflet with OpenStreetMap tiles (no API key). The tiles are a second remote request besides the Google route file; tests never load them.
- Position of Santa (a stop): `{ id, name, lat, lng, arrival }` — `arrival` is UTC milliseconds, `lat`/`lng` are degrees.
- Route: `src/route.js` exports `loadRoute({ search })` → `{ source: 'google' | 'offline', stops, total }`. The Google 2019 snapshot is fetched at runtime (never copied into the repo), invalid destinations are skipped, the return to Santa's Village is dropped and 12 evenly spaced stops are sampled. Network error, HTTP error, invalid data or 5 s timeout fall back to `OFFLINE_ROUTE` (fictional, in `src/route.js`); `?route=offline` skips the network.
- Test data: tests build a Google-shaped response from `OFFLINE_ROUTE` (`syntheticResponse` in `src/route.test.js`) and inject `loadRoute`/`fetchFn`; no test uses the network.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Start locally (http://localhost:5173) | `npm run dev` |
| Test | `npm test` |
| Production build | `npm run build` |
