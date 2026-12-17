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
| 39–43 | 6 · bonus | Add the ISS close-pass alert if tracking is accepted | [004](requirements/004-iss-close-pass.md) |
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
- Check: <steps you ran, e.g. npm test; compared list and map with route.ts>
- Evidence: <test result, screenshot or notes>
- Accepted by: <names>, <date>
```

## Rules of the game

- Change only the files the card lists. Shared contracts and fixtures stay unchanged.
- Use fixture time from the demo clock. Never use the computer's clock or live data.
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

**Part 6: track Santa live.** Start two sessions with **New worktree** from that shared branch. Session A takes 002 (playback); Session B takes 003 (the map marker). Use the chosen role in the relevant session or at the integration handoff. At minute 33, bring both branches into one checkout, connect the clock to the map, and follow the integration check. Try ISS card 004 only if tracking is accepted by minute 39.

**Demo and debrief.** Show the moving marker and, if completed, the close-pass alert. Name one piece of evidence and one decision your team made, including what the chosen role changed.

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
| `checkpoint/part-6-tracking` | 001–003 integrated | Tracking isn't accepted by minute 39. Verify this checkpoint and skip the bonus. |
| `checkpoint/part-6-iss-bonus` | 001–004 | Facilitator wants to show the bonus at minute 43. |

Use a checkpoint in a separate checkout if needed to preserve unfinished edits. Reapply the team's role setup if it isn't on the checkpoint.

## Starter on `main`

The React, TypeScript and Vite starter in your team's copy of this repository provides:

- `npm ci`, `npm run dev`, `npm test` and `npm run build`. Before the workshop, run `npx playwright install chromium` and `npm run test:e2e`. Rehearse the separate `webapp-testing` skill and its browser tooling in the Copilot App.
- `src/map/WorldMap.tsx`: a bundled world map, no API keys, that draws markers from a `markers` list and distinguishes marker kinds.
- `src/data/route.ts`: `route`, an ordered list of fictional stops with names, coordinates and arrival times.
- `src/contracts/position.ts`: `SantaPosition` (`stopId`, `name`, `lat`, `lon`, `at`).
- `src/data/sample-position.ts`: `samplePosition`.
- `src/data/iss.ts`: `issTrack` and `issScenarios` (`closePass` within 1,000 km of Santa's stop at that time, and `clear` farther away).
- `src/geo/distance.ts`: `groundDistanceKm(a, b)`.
- An empty `FEATURES.md` and short `.github/copilot-instructions.md` with the test commands. The checkpoint branches are fetched separately.

## Facilitator rehearsal notes

See the [rehearsal log](rehearsal.md) for per-card review and browser results.

- `toBeVisible` doesn't prove a marker isn't covered by another one. Look at the screenshot, or use a trial click as in the marker checkpoint's QA test.
- Install dependencies and Chromium before the clock starts. Install dependencies in each new worktree: its `node_modules` directory is not shared with the main checkout.
- For 002, keep the position and clock checks in component tests until the control is mounted. Run `npm run build` at handoff as well as `npm test`; the test runner does not type-check the code.
- If trying QA, run `npm run test:e2e -- e2e/santa-marker.spec.ts` in the marker worktree before and after implementation. The starter's `npm test` command does not run Playwright.
- At integration, compare against the pre-split commit as well as reviewing edits in the current session. Each branch can look correct in isolation while the wiring is still missing.
- The bonus fixture is reachable with **Next stop**: the alert shows at Oslo and clears at Cairo. Leave it optional; do not trade away time for the integrated browser check.
