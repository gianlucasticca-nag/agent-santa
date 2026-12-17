# Integrate and verify 002 + 003

**Part 6 · minutes 33–39 · one checkout**

## User need

As a visitor, I want Santa's marker to move along his route as the demo clock advances.

## Starting state

- Session A's branch has `002` (playback). Session B's branch has `003` (marker). Both are committed.
- Worktrees keep their edits separate. Nothing is combined until you do it.

**You may change:** `src/App.tsx` (connect the two), conflict resolution only, `FEATURES.md`.
**Don't change:** behavior already accepted in `FEATURES.md`.

## Steps

1. In the team's integration checkout, merge Session A's branch, then Session B's branch. Resolve any conflicts.
2. In `App.tsx`, replace `samplePosition` with the position from the demo clock, and show the **Next stop** control. Start playback only once `useRoute()` has loaded, so it uses the loaded stops.
3. Run `npm test`.
4. Inspect the combined diff against the pre-integration base, run `/review` on the current session changes, then use `webapp-testing` to launch the app and run the browser check below.

## Acceptance criteria (browser check)

1. On load, Santa is at the start stop, with its name in the label.
2. Click **Next stop**: the marker moves to the next stop and the label changes, without a reload.
3. Keep clicking: at the end stop, **Next stop** is disabled.
4. The `001` route list, source line and markers are unchanged. The same check works with `?route=offline`.
5. `npm test` passes.

## Accept

Record evidence (a screenshot or notes of what you clicked and saw, plus the test result). Add `002` and `003` entries to `FEATURES.md`, then commit. If something fails, tell the agent what you did, what you expected and what you saw.

**Checkpoint:** `checkpoint/part-6-tracking`

## Starter prompt

> Analyse the integration card for completeness, testability and conflicts with `FEATURES.md`. If too large, propose a split and wait. Otherwise integrate both branches as an experienced software engineer within the owned files and follow our chosen role guidance. Run `npm test`; hand me the combined diff for senior review (`/review`) and the `webapp-testing` launch and browser check. I'll accept `002` and `003` with evidence in `FEATURES.md` or redirect.
