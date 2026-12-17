# Rehearsal log

This dry run took one team through every card using the [loop](README.md#the-loop). The results are on the [checkpoint branches](README.md#fallback-checkpoints). It ran outside the Copilot App, so the [last section](#still-to-rehearse-in-the-copilot-app) lists what still needs a live run.

> **Update, 2026-12-17:** the route now comes from Google's 2019 route file, with the fictional route as the offline fallback, and the ISS track is a fictional demo generated around the loaded stops. Results below were recorded on the fictional route (Rovaniemi to Cape Town). The ISS alert now reads 890 km, not 993 km. See [Data sources checked](#data-sources-checked).

## How each stage was run

| Stage | In this rehearsal |
|---|---|
| Analyse | Each card was read back against `FEATURES.md` and its owned files. |
| Split | No card needed splitting. 002 and 003 were already split by the parallel part. |
| Develop and test | Code was written within the owned files. `npm test` and `npm run build` were run, and `npm run test:e2e` where a Playwright spec exists. |
| Senior review | A code-review agent reviewed each diff. It stood in for `/review`, which runs only inside the app. |
| Launch and check | The [webapp-testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) workflow was run with `playwright-cli` against `npm run dev`. The steps were open, console errors, failed requests, snapshot, click and screenshot. |
| Accept | Accepted only when review and browser findings were fixed. The evidence is in each branch's `FEATURES.md`. |

## Results per card

| Card | Review | Browser check | Redirect and fix |
|---|---|---|---|
| 001 route | Approve | Pass: four stops in order with UTC times; start, stop and end markers distinct | The test ignored arrival times, so it now asserts the full list text. |
| Role (QA + gitmoji) | n/a | n/a | The QA browser test failed before 003 and passed after. Commits on the tracking line use gitmoji. |
| 002 playback | Approve | After integration (the control isn't mounted yet) | `usePlayback` now returns the indexed stop instead of looking it up again by time. |
| 003 marker | **Request changes** | **Fail at first:** the opaque Santa marker hid the Oslo stop | See [the main finding](#main-finding). |
| Integrate | **Request changes** | **Fail at first:** Santa hid Start on load. Pass after the fix: Rovaniemi → Cape Town, all route markers visible, button disabled at the end | `FEATURES.md` had claimed every stop stayed visible. The entry now records what was checked. |
| 004 ISS bonus | Approve | Pass: alert "Close pass: ISS is 993 km from Santa" at Oslo, cleared at Cairo | `npm test` now covers the rendered alert (`src/App.test.tsx`), not only Playwright. |

## Main finding

The starter drew Santa as an opaque circle on top of the route marker at the same position. Teams can't change `src/map/**`, so they couldn't fix it either.

Playwright's `toBeVisible` still passed. It checks size and CSS, not whether another element covers the marker. The review and the browser screenshot caught it.

Changes:

- **Starter:** Santa is now an unfilled ring, and `src/map/WorldMap.test.tsx` checks it.
- **Card 003:** a criterion now says the route marker under Santa stays visible.
- **QA test:** a trial click fails if the stop marker is covered.

This is a good debrief story: the agent's summary and a green test both said "done", but the evidence didn't.

## Timing and friction

The code was written directly, so the technical time per card was minutes. This doesn't measure participant time. Expected pressure points against the budget:

- **Part 4 (8 min):** realistic for 001 if dependencies and Chromium are installed beforehand.
- **Part 6 parallel (9 min):** each new worktree needs `npm ci`, about 30–60 s. Session B also needs the e2e test if the team uses QA.
- **Integration (6 min):** the tightest slot. Both branches edit `FEATURES.md`, so expect a small merge conflict. Wiring `App.tsx` is the real work. The browser check and `/review` must still fit.
- **Bonus (4 min):** only for teams that are already accepted.
- **Browser tooling:** the skill's browser snapshots are saved as files. Clicking by `ref` from a stale snapshot looked like a failure until the snapshot was refreshed. Rehearse this in the app.

The 45-minute plan is unchanged.

## Data sources checked

Checked on 2026-12-17. None of these is a documented, supported contract except where noted; each may change.

| Source | What it returned | How the workshop uses it |
|---|---|---|
| [Google route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b) | `{ destinations: [...] }`, 420 items with `id`, `city`, `region`, `arrival`/`departure` (epoch ms, December 2019), `location.lat`/`lng`, and unused fields such as `population`, `presentsDelivered` and `details`. The first and last items are both Santa's Village. CORS `*`. Usage terms not published. | 001 core route via the starter adapter: 12-stop sample of 419 stops, fetched at runtime, offline fallback. |
| [Google `santa-api` info](https://santa-api.appspot.com/info?client=web&language=en&fingerprint=&routeOffset=0&streamOffset=0) | `status: OK`, `now`, `takeoff` (2026-12-24 10:00 UTC), `duration`, `location` (matched our network location, not Santa's) and a `route` URL whose file had the same 420 destinations. CORS `*`. Undocumented. | Mentioned in 001 as the discovery step; not used by the app. |
| [n8n Santa Tracker](https://santa-tracker.n8n.io/) `/api/info` | Documented public endpoint: status, journey, current/next stop, progress; no full route. `scheduled` before 24 December. | Optional live-feed card. |
| [Where the ISS at?](https://wheretheiss.at/w/developer) | Documented, no key, about 1 request/s, up to 10 timestamps per positions request. A sweep of all 420 arrivals (42 requests) found the nearest approach at Hobart: 1,101.6 km ground, 437.6 km altitude, about 1,219 km straight-line. Hobart was spot-checked again here with one request. | 004 real-data check only. The 004 alert uses a fictional track. |

## Still to rehearse in the Copilot App

- `/review` in a real session, and how long it takes on these diffs.
- Agent discovery from `.github/agents/` and the role cards.
- Running the webapp-testing skill from a session, including starting the dev server.
- Two parallel **New worktree** sessions and bringing both branches into one checkout.
- Human acceptance time with mixed-skill teams.
- 001 is larger now (source line, loading state, date format, browser tests for served and failed routes). Watch whether 8 minutes is enough; if not, move the outage browser test to integration.
- Whether the venue network reaches `firebasestorage.googleapis.com`.
