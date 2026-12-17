# 004 — Show the ISS and alert on a close pass

**Part 6 optional extension · minutes 39–43 · only after tracking is accepted · alternative to the [live Santa feed](optional-live-feed.md)**

> **Synthetic data.** The close pass in this card is staged by a fictional ISS track, so every team sees the alert. It isn't a real ISS pass. Real ISS positions at the 2019 route's arrival times never come within 1,000 km of Santa (see [Real data check](#real-data-check)).

## User need

As a visitor, I want to see the International Space Station (ISS) on the same map and get an alert when it passes close to Santa.

## Starting state

- `001`–`003` are accepted and integrated. If catching up on tracking at minute 39, skip this card.
- ISS demo: `issDemoFor(stops)` in `src/data/iss.ts` returns a **fictional** ISS `track` (timestamped positions) built around the loaded route, plus two demo times. `closePass` is the second stop's arrival, about 890 km from Santa. `clear` is the third stop's arrival, on the other side of the Earth. It works with the Google 2019 sample and the offline route alike. It is not a real ISS pass, and the route is a 2019 snapshot, so don't present it as one.
- Distance helper: `src/geo/distance.ts` exports `groundDistanceKm(a, b)`.
- Threshold: a close pass means the ISS and Santa are **within 1,000 km of each other on the map**.

**You may change:** `src/features/iss/**` (new), `src/App.tsx` (to mount the ISS marker and alert), tests, and any files your role card adds.
**Don't change:** `src/data/**`, `src/contracts/**`, `src/map/**`, and accepted behavior.

## Acceptance criteria

1. At the current demo time, the map shows an ISS marker from the most recent `track` entry, named **ISS (fictional demo)**. It looks different from Santa's marker.
2. At `closePass`, an alert says **Close pass (fictional ISS demo): ISS is N km from Santa** (N rounded to whole kilometres). Screen readers announce it.
3. At `clear`, there is no alert. Moving from a close pass to a clear time removes the alert without a reload.
4. Distance is the ground distance between the two map positions at the same demo time. Altitude is ignored. Call it a close pass, never a collision: the ISS flies about 400 km up.
5. The ISS needs no network. Tests use the offline route; live ISS data is out of scope.
6. Everything in `FEATURES.md` still works, and `npm test` passes.

## Check

Run `npm test` and `/review`, then use `webapp-testing` to launch the app. Advance the demo clock from the close-pass time to the clear time and check that the alert appears and clears. Accept with evidence in `FEATURES.md` before committing, or redirect.

## Real data check

Optional stretch for a longer session, or a facilitator demo. Not part of the 4-minute slot and never part of the tests.

- [Where the ISS at?](https://wheretheiss.at/w/developer) has a free API with no key. `GET https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=<t1,…,t10>&units=kilometers` returns `latitude`, `longitude`, `altitude`, `velocity` and `timestamp` for up to 10 Unix timestamps (seconds) per request. The limit is about 1 request per second.
- Sweeping all 420 route arrivals takes 42 requests (done once on 2026-12-17). The **nearest approach** at an arrival time was Hobart, 24 Dec 2019 13:17 UTC: ground distance 1,101.6 km, ISS altitude 437.6 km, straight-line distance about 1,219 km. No stop was within 1,000 km. Only arrival times were sampled; the ISS may pass closer between them.
- So a real-data version shows the nearest approach on the route, not an alert. Record it as a finding; don't change the demo threshold to make the real data trigger it.

**Facilitator demo checkpoint:** `checkpoint/part-6-iss-bonus`

## Starter prompt

> Analyse card `004` for completeness, testability and conflicts with `FEATURES.md`. If too large, propose a split and wait. Otherwise develop as an experienced software engineer within the owned files, using `issDemoFor` with the loaded stops and the ground-distance helper, with no new network calls. Run `npm test` and hand me the diff for senior review (`/review`) and the `webapp-testing` launch and browser check. I'll accept with evidence in `FEATURES.md` or redirect.
