# Rehearsal log

This dry run took one team through every card using the [loop](README.md#the-loop). The results are on the [checkpoint branches](README.md#fallback-checkpoints). It ran outside the Copilot App, so the [last section](#still-to-rehearse-in-the-copilot-app) lists what still needs a live run.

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

## Still to rehearse in the Copilot App

- `/review` in a real session, and how long it takes on these diffs.
- Agent discovery from `.github/agents/` and the role cards.
- Running the webapp-testing skill from a session, including starting the dev server.
- Two parallel **New worktree** sessions and bringing both branches into one checkout.
- Human acceptance time with mixed-skill teams.
