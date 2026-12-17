# Workshop instructions

- Read the assigned requirement and `FEATURES.md` before editing. Stay within owned files; split oversized requirements before implementation.
- Keep changes small, typed and local. Use the demo clock, never the system clock. Get route data only via `useRoute()`; tests never use the network (use `src/data/route.ts` and `e2e/google-route.ts`).
- Run `npm test` and, for browser checks, launch with `npm run dev` or run `npm run test:e2e`. Report the actual result.
- Let the team accept or redirect. Do not mark requirements accepted without evidence or commit without permission.
- When a commit is authorised, use one gitmoji followed by an imperative subject.
