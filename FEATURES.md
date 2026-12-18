# Accepted features

## Accepted

Accepted by the team (@gianlucasticca-nag) on 2026-12-18 on the basis of the evidence below. Checks were run on branch `gianlucasticca-nag-santa-route-scaffold`.

| Card | Evidence |
| --- | --- |
| 000 Where's Santa? app | `npm test` and `npm run build` pass; dev server on `127.0.0.1:5173` serves title and `h1` "Where's Santa?". |
| 001 Santa's route | Manual browser check with the Google route ("12 of 419 stops", start/end/numbered markers, list) and with `?route=offline` (offline source line, 6 stops). Fallback covered by unit tests (network error, HTTP error, invalid data, timeout). No automated browser test yet. |
| 002 Route playback | Unit and component tests: stop at arrival, most recent stop between arrivals, start before / end after, no dependency on the computer's clock, **Next stop** disabled at the end. |
| 003 Santa on the map | Component tests for one marker, label, accessible name `Santa at <stop name>`, moving marker. Manual browser check: ring around stop 1 doesn't cover it. |
| Integration 002 + 003 | Manual browser check with `?route=offline`: Santa starts at the start stop, **Next stop** moves marker and label, disabled at the end (Sydney). Not checked manually with the Google route. |

Latest test run: 4 files, 30 tests passed; `npm run build` succeeded.

## Shared decisions

- Stack: Node.js 22.12+, React, Vite, Vitest with Testing Library (jsdom).
- Source lives in `src/`; tests sit next to the code as `src/**/*.test.{js,jsx}`.
- Map: Leaflet with OpenStreetMap tiles (no API key). The tiles are a second remote request besides the Google route file; tests never load them.
- Position of Santa (a stop): `{ id, name, lat, lng, arrival }` — `arrival` is UTC milliseconds, `lat`/`lng` are degrees.
- Route: `src/route.js` exports `loadRoute({ search })` → `{ source: 'google' | 'offline', stops, total }`. The Google 2019 snapshot is fetched at runtime (never copied into the repo), invalid destinations are skipped, the return to Santa's Village is dropped and 12 evenly spaced stops are sampled. Network error, HTTP error, invalid data or 5 s timeout fall back to `OFFLINE_ROUTE` (fictional, in `src/route.js`); `?route=offline` skips the network.
- Playback (`src/playback.js`, `src/usePlayback.js`, `src/NextStopButton.jsx`): the demo clock starts at the first arrival once the route has loaded. `stopAt(stops, time)` returns the most recent stop reached (no interpolation; start before the first arrival, end after the last); time never comes from the computer's clock. **Next stop** jumps to the next arrival and is disabled at the end.
- Santa marker (`src/SantaMap.jsx`): `SantaMap` takes `santa` (a stop, same representation) and draws one hollow ring with the stop name as label and aria-label `Santa at <stop name>`; it moves instead of being duplicated and doesn't cover the route stop underneath.
- Test data: tests build a Google-shaped response from `OFFLINE_ROUTE` (`syntheticResponse` in `src/route.test.js`) and inject `loadRoute`/`fetchFn`; no test uses the network.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Start locally (http://localhost:5173) | `npm run dev` |
| Test | `npm test` |
| Production build | `npm run build` |
