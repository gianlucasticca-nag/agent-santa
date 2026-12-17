# Where's Santa? Tutorial overview

## Slide 1: What we'll build

- **Goal:** a small web app that shows where Santa is on his route.
- **Starter:** React, TypeScript and Vite, with a bundled world map and a tested route adapter.
- **Real route, not live:** Santa's stops come from Google Santa Tracker's 2019 route file, with an offline fallback. A demo clock keeps results predictable.
- **Optional extensions:** a live Santa feed, or a staged ISS close-pass alert (fictional ISS track).

> Speaker notes:
>
> For the rest of the workshop, your team builds Where's Santa?, a small map app. The starter already runs: it has a world map, a few shared types, and a small adapter that loads Santa's real 2019 route from Google's Santa Tracker file. That's a snapshot, not live tracking. If the network or the file fails, the app falls back to a built-in route, so nobody is blocked. A demo clock moves Santa, so we don't need to wait for December 24. If there's time at the end, you can plug in a public live feed, but this route stays the default. You won't write the app by hand. You'll give agents clear requirements, steer them, and decide whether the result is good enough.

---

## Slide 2: The play-agent loop, without the overhead

- **Analyse:** check completeness, testability and conflicts; use Plan mode to split oversized work.
- **Develop and test:** steer the default agent as an experienced engineer; run `npm test`.
- **Senior review and browser check:** use `/review`, then launch and check with `webapp-testing`.
- **Human decision:** accept with evidence in `FEATURES.md`, or redirect and check again.

> Speaker notes:
>
> Start by asking whether the card is complete, testable, and consistent with what we've accepted. A small card needs only a quick read-back. If it's too big, use Plan mode to propose smaller pieces. Then ask the default agent to work like an experienced engineer: stay in scope and test the change. Open Changes, ask for a senior code review with `/review`, and have the webapp-testing skill launch the app and exercise the card. Your team looks at the evidence and either records accepted behavior in FEATURES.md or explains what needs to change.

---

## Slide 3: How the parts build on each other

- **Part 4 (8 min):** one session shows the route as a list and on the map.
- **Part 5 (3 min):** add a designer, test engineer, or gitmoji convention before splitting the work.
- **Part 6 (15 min):** track Santa live on the map: build playback and the moving marker in parallel, then integrate and verify.
- **Optional (4 min):** after tracking is accepted, pick one: the live Santa feed or the staged ISS close-pass alert.
- **Rules:** stay within owned files, use the demo clock, check before accepting. Behind? Use the checkpoint branch.

> Speaker notes:
>
> First, one session shows Santa's route from start to finish. Then pick a role and put it to work before the split. Use a designer to plan the marker, a QA engineer to write a test first, or gitmoji guidance for the branch commits. Next, one worktree builds playback and the other draws the marker. Bring them together and check that advancing the clock moves Santa and updates the label. If that passes and there's time, your facilitator picks one extension: a live Santa feed or the ISS alert. The ISS alert is staged with a fictional track, because the real ISS never came that close to the 2019 route. Stay within owned files, use the demo clock, and don't accept without evidence. Use the checkpoint if you're behind.

Sources: [tutorial guide](../../tutorial/README.md), [requirement cards](../../tutorial/requirements/), [role cards](../../tutorial/roles/), [workshop proposal](../workshop-proposal.md).
