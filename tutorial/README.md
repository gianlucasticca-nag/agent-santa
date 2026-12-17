# Where's Santa? Tutorial guide

A guide for facilitators and participants for Parts 3–6 of the 45-minute workshop. Parts 1–2 are slide talks in [docs/slides](../docs/slides/).

## Timing

| Minutes | Part | What happens | Material |
|---|---|---|---|
| 0–5 | 1 | GitHub Copilot app introduction | [slides](../docs/slides/01-copilot-app-intro.md) |
| 5–10 | 2 | From play-agent to standard customizations | [slides](../docs/slides/02-from-play-agent.md) |
| 10–13 | 3 | Tutorial overview | [slides](../docs/slides/03-tutorial-overview.md) |
| 13–21 | 4 | One requirement, one session | [001](requirements/001-santa-route.md) |
| 21–24 | 5 | Add a role for the tracking work | [role cards](roles/) |
| 24–39 | 6 | Track Santa live: route playback and moving marker in parallel (24–33), then integrate and verify (33–39) | [002](requirements/002-route-playback.md), [003](requirements/003-santa-marker.md), [integrate](requirements/integrate-002-003.md) |
| 39–43 | 6 · optional | If tracking is accepted, pick **one** extension: the live Santa feed, or the ISS close-pass alert (fictional demo). Show both only if time allows. | [live feed](requirements/optional-live-feed.md), [004](requirements/004-iss-close-pass.md) |
| 43–45 | — | Demo and debrief | — |

## The loop

Use the play-agent loop on every card, without retry counters or trace journals:

| Stage | What to use |
|---|---|
| Analyse | In [Interactive mode](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions#choosing-a-session-mode), check completeness, testability and conflicts with `FEATURES.md`. For a small card, a short read-back is enough. |
| Break down or split | If the card is too big, use built-in **Plan** mode to propose smaller acceptance slices; the team approves before coding. The published [Plan agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/plan.agent.md) is optional; rehearse it first because it lists VS Code tools. |
| Develop | Use the default agent in **Interactive** with short repository instructions. Ask it to work as an experienced software engineer: follow existing patterns, keep the diff focused, and preserve accepted behavior. |
| Test | Run `npm test` in the session terminal. For Playwright specs, use the pinned [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md). |
| Senior code review | Inspect **Changes**, then invoke built-in [`/review`](https://docs.github.com/en/enterprise-cloud@latest/copilot/reference/github-copilot-app-reference/slash-commands) in the session. Focus on correctness, regressions, and missing tests. Review the final diff before committing it. |
| Launch and check | Ask the pinned [webapp-testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) to start the app if needed and run the card's browser steps. Capture what happened; it doesn't replace the automated tests. Card 002's unmounted control gets its browser check after integration. |
| Human accept or redirect | Compare **Changes**, test output and browser evidence against the card. Only then record accepted behavior in `FEATURES.md`; otherwise give the expected and actual result and check again after a fix. |

Use the starter prompt for the first stages, then invoke `/review` and request the browser check yourself. If a check is blocked, don't mark it as passed. For the parallel cards, branch commits make changes available for integration; acceptance and `FEATURES.md` updates wait for the integrated check.

`FEATURES.md` entry format:

```markdown
## 001 — Show Santa's route
- Card: tutorial/requirements/001-santa-route.md
- Check: <steps you ran, e.g. npm test; compared list and map with the source line; tried ?route=offline>
- Evidence: <test result, screenshot or notes>
- Accepted by: <names>, <date>
```

## Rules of the game

- Change only the files the card lists. Shared contracts and fixtures stay unchanged.
- Use the demo clock, never the computer's clock. Route data comes only through the provided `useRoute()`: Google's 2019 snapshot, or the offline fallback. Live data is only for the opt-in mode of the optional live-feed card.
- Tests never use the network: use the offline route in unit tests and `e2e/google-route.ts` in browser tests.
- Accept only with evidence. The agent's summary is not evidence.
- Behind schedule? Start the next part from its checkpoint branch. Finishing the loop matters more than finishing every feature.

## Part by part

**Part 4: one requirement.** Start one session with card 001. Accept it, update `FEATURES.md`, and commit in the team's checkout so the tracking sessions can start from it.

**Part 5: add a role.** Pick one or more role cards and prepare them before starting the tracking sessions:

| Role card | Type | Changes when… |
|---|---|---|
| [UX/UI designer](roles/ux-ui-designer.md) | Custom agent | Before code: the design note guides the look and text. |
| [Gitmoji commits](roles/gitmoji-commits.md) | Repository instruction (+ optional skill) | At commit time: each commit's intent is visible in history. |
| [QA/test engineer](roles/qa-test-engineer.md) | Custom agent | Before code: one acceptance test from a tracking card fails for the expected reason. |

Put the selected profile, instructions, or design note on the team's shared starting branch so both worktrees can see them. If QA provides a failing test, keep it with the session that owns that feature rather than breaking both worktrees' starting checks.

**Part 6: track Santa live.** Start two sessions with **New worktree** from that shared branch. Session A takes 002 (playback); Session B takes 003 (the map marker). Use the chosen role in the relevant session or at the integration handoff. At minute 33, bring both branches into one checkout, connect the clock to the map, and follow the integration check.

**Optional extensions (39–43).** Only if tracking is accepted by minute 39. The facilitator picks one for the room:

1. [Live Santa feed](requirements/optional-live-feed.md): an opt-in adapter for the public n8n feed showing Santa's live position and progress. The 001 route stays the default and fallback. The feed has no full route list, so the route and the ISS demo stay as they are. It has no checkpoint and depends on the date and the venue network.
2. [ISS close pass (004)](requirements/004-iss-close-pass.md): fully offline and deterministic, with the `checkpoint/part-6-iss-bonus` solution. The close pass is staged by a **fictional** ISS track. Real ISS data at the 2019 arrival times comes no closer than 1,101.6 km (Hobart), so the card's optional real-data check reports the nearest approach instead of an alert.

Choose the ISS card if the network is uncertain or the date is before 24 December (the live feed is then static at the North Pole). Show both only in a longer session, or demo the second from its card or checkpoint during the debrief.

**Demo and debrief.** Show the moving marker and, if completed, the extension you chose. Name one piece of evidence and one decision your team made, including what the chosen role changed.

## Fallback checkpoints

Each team should fork or copy the repository and clone their own copy. GitHub's fork form defaults to copying only the default branch. To fetch a checkpoint without bringing solution code into your team's `main`, run this in your clone:

```sh
git fetch https://github.com/davidpichot-nag/agent-santa.git checkpoint/part-6-tracking
git switch -c recovered-tracking FETCH_HEAD
```

Substitute the checkpoint you need. Use a separate checkout if you have unfinished local changes. `checkpoint/part-6-iss-bonus` is the full worked solution.

The starter provides branches teams can switch to when they fall behind:

| Branch | Contains | Use when |
|---|---|---|
| `checkpoint/after-part-4` | 001 accepted | Part 4 isn't done by minute 21. |
| `checkpoint/part-6-playback` | 001 + 002 | Session A is stuck at minute 33. |
| `checkpoint/part-6-marker` | 001 + 003 | Session B is stuck at minute 33. |
| `checkpoint/part-6-tracking` | 001–003 integrated | Tracking isn't accepted by minute 39. Verify this checkpoint and skip the optional extensions. |
| `checkpoint/part-6-iss-bonus` | 001–004 | Facilitator wants to show the ISS extension at minute 43. The live-feed card has no checkpoint. |

Use a checkpoint in a separate checkout if needed to preserve unfinished edits. Reapply the team's role setup if it isn't on the checkpoint.

## Starter on `main`

The React, TypeScript and Vite starter in your team's copy of this repository provides:

- `npm ci`, `npm run dev`, `npm test` and `npm run build`. Before the workshop, run `npx playwright install chromium` and `npm run test:e2e`. Rehearse the separate `webapp-testing` skill and its browser tooling in the Copilot App.
- `src/map/WorldMap.tsx`: a bundled world map, no API keys, that draws markers from a `markers` list and distinguishes marker kinds.
- `src/data/use-route.ts`: `useRoute()` loads Santa's route from [Google Santa Tracker's route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b) through the tested adapter in `src/data/google-route.ts`.
  - The data is a static **2019 snapshot**, not live. The adapter reads only `id`, `city`, `arrival` (UTC milliseconds, so dates in December 2019) and `location.lat`/`lng`.
  - It keeps a 12-stop sample of the 419 stops (420 minus the return to Santa's Village).
  - On a network, HTTP or data error, or after a 5-second timeout, it returns the fallback. `?route=offline` skips the network.
  - The file is undocumented, its usage terms aren't published, and it may change, so it is fetched at runtime and never stored in the repository.
- `src/data/route.ts`: `route`, the fictional offline fallback route, also used by tests. `src/data/google-route.sample.ts` wraps it in Google's response shape, and `e2e/google-route.ts` serves it (or simulates an outage) in browser tests.
- `src/contracts/position.ts`: `SantaPosition` (`stopId`, `name`, `lat`, `lon`, `at`).
- `src/data/sample-position.ts`: `samplePosition`.
- `src/data/iss.ts`: `issDemoFor(stops)`, a **fictional** ISS track built around the loaded route. `closePass` (second stop) is about 890 km from Santa and `clear` (third stop) is far away. It isn't a real ISS pass.
- `src/geo/distance.ts`: `groundDistanceKm(a, b)`.
- An empty `FEATURES.md` and short `.github/copilot-instructions.md` with the test commands. The checkpoint branches are fetched separately.

## Facilitator rehearsal notes

See the [rehearsal log](rehearsal.md) for per-card review and browser results.

- `toBeVisible` doesn't prove a marker isn't covered by another one. Look at the screenshot, or use a trial click as in the marker checkpoint's QA test.
- Install dependencies and Chromium before the clock starts. Install dependencies in each new worktree: its `node_modules` directory is not shared with the main checkout.
- For 002, keep the position and clock checks in component tests until the control is mounted. Run `npm run build` at handoff as well as `npm test`; the test runner does not type-check the code.
- If trying QA, run `npm run test:e2e -- e2e/santa-marker.spec.ts` in the marker worktree before and after implementation. The starter's `npm test` command does not run Playwright.
- At integration, compare against the pre-split commit as well as reviewing edits in the current session. Each branch can look correct in isolation while the wiring is still missing.
- Check the venue network reaches `firebasestorage.googleapis.com` before the event. If it doesn't, the app falls back after up to 5 seconds; facilitators can share `?route=offline` to skip the wait.
- The ISS demo is reachable with **Next stop**: the alert shows at the first stop after the start (about 890 km) and clears at the next. Leave it optional; do not trade away time for the integrated browser check.
