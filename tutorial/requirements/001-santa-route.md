# 001 — Show Santa's route

**Part 4 · 8 minutes · one session**

## User need

As a visitor, I want to see where Santa starts, where he ends, and the stops in between, so I understand his journey before tracking him. I also want to know where the route data comes from.

## Starting state

- Starter app runs with `npm run dev` and shows an empty world map.
- Route source (provided, tested): `useRoute()` in `src/data/use-route.ts` returns `undefined` while loading, then a `LoadedRoute`:
  - `source: 'google-2019'`: a 12-stop sample (`stops`) of Google Santa Tracker's route file (`totalStops` stops), or
  - `source: 'offline-fixture'`: the fictional route in `src/data/route.ts`, used when Google's file can't be loaded (`problem` says why).
- `?route=offline` in the URL skips the network.
- Map component: `src/map/WorldMap.tsx` draws markers from a `markers` list.
- Browser tests: `e2e/google-route.ts` can serve a synthetic Google-shaped response or simulate an outage.

**You may change:** `src/features/route-overview/**` (new), `src/App.tsx` (to mount the overview only), `e2e/route-source.spec.ts` (new).
**Don't change:** `src/data/**`, `src/contracts/**`, `src/map/**`.

## About the data

- [Google's route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b) is a static **2019 snapshot**, not live. It's referenced by Google's [Santa Tracker fallback code](https://github.com/google/santa-tracker-web/blob/main/static/scenes/routedev/README.md).
- The adapter reads only `id`, `city`, `arrival` and `location.lat`/`lng`. `arrival` is UTC milliseconds since the epoch, so times are from 24–25 December **2019**. The route crosses midnight UTC, so show the date as well as the time. The return to Santa's Village is dropped so the end marker doesn't sit on the start.
- Google's tracker discovers this file through `https://santa-api.appspot.com/info?client=web&language=en&fingerprint=&routeOffset=0&streamOffset=0`. On 2026-12-17 that response had `status`, `now`, `takeoff` (2026-12-24 10:00 UTC), `duration`, a `location` string and a `route` array with a Firebase URL for the route file. That URL returned the same 420 destinations and 2019 times. `location` matched the caller's network location (Zurich), not Santa's. The starter uses the fixed route URL instead of this discovery step, to keep one undocumented dependency rather than two.
- The file is undocumented and its usage terms aren't published. It may change or disappear, so it is fetched at runtime and never copied into the repository. The fallback keeps the workshop running.

## Acceptance criteria

1. While loading, the page says **Loading Santa's route…**. It never waits more than a few seconds; the adapter times out and falls back.
2. A source line says either **Route: Google Santa Tracker, 2019 snapshot (12 of N stops). Not live.** with a link to the source, or **Route: offline demo fixture (Google route unavailable).**
3. A list titled **Santa's route** shows the loaded stops in travel order, with name and arrival as day, month and time in UTC (for example **24 Dec 10:00 UTC**). The first item is labelled **Start**, the last **End**, and stops in between are numbered 1, 2, 3, …
4. The map shows one marker per stop. The start and end markers look different from the stops in between.
5. Tests with a different set of stops cover the list order, labels and times. A browser test covers both sources: the served sample, and the simulated outage. `npm test` passes with no network.

## Check

Run `npm test`, `npm run test:e2e` and `/review`. Then use `webapp-testing` to launch the app, once normally and once with `?route=offline`, and compare the list and map. If the venue network blocks Google, record that the fallback was shown. Accept with evidence in `FEATURES.md` before committing, or redirect.

**Checkpoint:** `checkpoint/after-part-4`

## Starter prompt

> Analyse card `001` for completeness, testability and conflicts with existing behavior. If too large, propose a split and wait. Otherwise develop as an experienced software engineer within the owned files: use the provided `useRoute()` and don't fetch anything yourself. Run `npm test` and `npm run test:e2e`, then hand me the diff for senior review (`/review`) and the `webapp-testing` launch and browser check, normal and `?route=offline`. I'll accept with evidence in `FEATURES.md` or redirect.
