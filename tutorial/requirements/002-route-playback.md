# 002 — Play back Santa's route with a demo clock

**Part 6 · Session A · separate worktree · minutes 24–33**

## User need

As a visitor, I want to step through Christmas Eve and see where Santa is at each moment, without waiting for the real date.

## Starting state

- `001` is accepted and committed (or start from `checkpoint/after-part-4`).
- Shared contract: `src/contracts/position.ts` defines `SantaPosition` (`stopId`, `name`, `lat`, `lon`, `at`). Session B uses the same type. **Don't change it.**
- Playback works on whatever stops it's given. At integration they come from `useRoute()`: the Google 2019 sample or the offline route. In tests, use `route` from `src/data/route.ts` or your own stops.

**You may change:** `src/features/playback/**` (new), including tests.
**Don't change:** `src/App.tsx`, `src/features/santa-marker/**`, `src/data/**`, `src/contracts/**`, `src/map/**`. Session B owns `App.tsx`; integration connects both.

## Acceptance criteria

1. Given a demo time equal to a stop's arrival time, playback returns that stop as a `SantaPosition`.
2. Between two arrivals, it returns the most recent stop reached. No interpolation between stops.
3. Before the first arrival, it returns the start; after the last, it returns the end.
4. Time always comes from the demo clock, never the computer's clock. Tests pass on any date.
5. A **Next stop** control advances the demo clock to the next arrival and is disabled at the end. A component test covers this; the control doesn't need to be on the page yet.
6. `npm test` passes.

## Check

Run `npm test` and `/review`. Check that tests predict the right stops at fixture times, then commit for integration. The control isn't mounted yet: defer the `webapp-testing` launch and browser check, human acceptance, and `FEATURES.md` entry to [integration](integrate-002-003.md).

**Checkpoint:** `checkpoint/part-6-playback`

## Starter prompt

> Analyse card `002` for completeness, testability and conflicts with `FEATURES.md`. If too large, propose a split and wait. Otherwise develop as an experienced software engineer within the owned files, following our chosen role guidance and using fixture time only. Run `npm test` and hand me the diff for senior review (`/review`). Defer the `webapp-testing` launch and browser check to integration, where I'll accept with evidence in `FEATURES.md` or redirect.
