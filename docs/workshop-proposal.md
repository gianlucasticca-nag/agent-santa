# Where’s Santa? A 45-minute GitHub Copilot App workshop

**Learning outcome:** Given a short requirement, a team can divide the work between two Copilot sessions, steer the agents, combine their changes, and decide whether the result meets the requirement. A moving Santa marker is the demo; the team's acceptance decision is the lesson.

## What to keep from play-agent

The `play-agent` README describes a loop from requirement to implementation, checks, review, and human acceptance. Keep the numbered Markdown briefs and the list of accepted behaviors (`FEATURES.md`). Leave out the custom loop orchestrator, retry accounting, and trace journals. Instead of asking one agent to run the whole factory, let participants operate one small version of it themselves.

Prepare a **separate Git-backed workshop starter** based on `play-agent`, not a Santa folder that still inherits the original orchestrator instructions. Leave the original example intact. Recommend React, TypeScript, and Vite, with a bundled world map. Santa's route is loaded from Google Santa Tracker's static 2019 route file through a tested adapter, with a fictional offline fallback. No map keys, backend, or live data are needed for the core exercise.

## Live agenda

| Minutes | Activity | Observable result |
|---|---|---|
| 0–5 | **Part 1: Copilot app introduction** ([slides](slides/01-copilot-app-intro.md)). What the app is for; agents, instructions, skills, tools and MCP; parallel sessions on worktrees; review and verify. | Participants can explain why two agents can safely edit in parallel, but their results do not combine automatically. |
| 5–10 | **Part 2: From play-agent to standard customizations** ([slides](slides/02-from-play-agent.md)). The original requirement-to-acceptance loop, then an old-to-new mapping to built-in and published customizations. Stage the files before the event; don’t spend live time installing them. | Teams see which behavior comes from repository guidance and which requires an explicit request. |
| 10–13 | **Part 3: Tutorial overview** ([slides](slides/03-tutorial-overview.md)). The app goal, the requirement-card loop, how Parts 4–6 build on each other, and the rules. | Teams know what they must demonstrate, not just what to prompt. |
| 13–21 | **Part 4: One requirement, one session** ([001](../tutorial/requirements/001-santa-route.md)). Show the route’s start, end and stops between, as a list and on the map. | The route and its source line match the loaded data, including the offline fallback; the team accepts it with evidence and records it in `FEATURES.md`. |
| 21–24 | **Part 5: Add a role for tracking** ([role cards](../tutorial/roles/)). Pick one or more: UX/UI designer, gitmoji commit convention, or QA/test engineer. | The chosen role is ready to use before the sessions split. |
| 24–39 | **Part 6: Track Santa live: route playback and moving marker in parallel** ([002](../tutorial/requirements/002-route-playback.md), [003](../tutorial/requirements/003-santa-marker.md), [integrate](../tutorial/requirements/integrate-002-003.md)). Use the chosen role while both sessions work in separate worktrees (24–33), then connect them and verify in one checkout (33–39). | Advancing the demo clock moves Santa and updates the label. A human accepts with evidence in `FEATURES.md` or redirects. |
| 39–43 | **Part 6 optional extension: pick one** ([live Santa feed](../tutorial/requirements/optional-live-feed.md) or [004 ISS close pass](../tutorial/requirements/004-iss-close-pass.md)). Try this only after accepting the integrated tracker. Choose ISS if the network is uncertain or before 24 December; show both only if time allows. | Live mode shows position and progress and falls back to the route demo, or the fictional ISS demo shows and clears the alert. |
| 43–45 | **Demo and debrief.** Show the moving marker, one piece of evidence, and one decision the human made that the agent could not infer. | Each team can repeat the workflow for a different feature. |

## Published customization shortlist

| Resource | Job in the workshop |
|---|---|
| [Plan agent](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/plan.agent.md) | Optional alternative to built-in Plan mode. Its profile lists VS Code tools; confirm it works in the target Copilot App before relying on it. |
| [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md) | Apply standing guidance to the acceptance test, not to the app generally. Demonstrate the file glob with `e2e/santa.spec.ts`. |
| [Web app testing skill](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/skills/webapp-testing/SKILL.md) | Launch the app if needed and check the card in a real browser. This skill gathers evidence; it does not author the committed test suite. |

Pin the chosen upstream revisions and record attribution before distribution. Rehearse profile discovery, scoped instructions, and skill invocation in the actual App. Preinstall Node 22+, dependencies, browser tooling, and a working browser; provide a known-good integration checkpoint if agent latency consumes the lab.

## Tutorial cards

The [tutorial guide](../tutorial/README.md) links the cards in workshop order. Each requirement card gives the user need, starting state, owned files, acceptance criteria, checkpoint, and a starter prompt.

| Card | Acceptance example |
|---|---|
| [001: Show Santa’s route](../tutorial/requirements/001-santa-route.md) | Show the start, end, and all stops in between, both on the map and in an ordered list. The route comes from Google's 2019 route file (12-stop sample) through the starter's adapter, with the offline fallback, and the page names its source. |
| [002: Route playback](../tutorial/requirements/002-route-playback.md) | A known demo time returns the expected stop. **Next stop** advances the clock and is disabled at the end. |
| [003: Santa marker](../tutorial/requirements/003-santa-marker.md) | Show Santa and the stop name for a supplied position. A new position updates the existing marker and label. |
| [Integrate and verify 002 + 003](../tutorial/requirements/integrate-002-003.md) | Connect the demo clock to the marker. Verify in the browser that both marker and label update, then record accepted behavior with evidence in `FEATURES.md`. |
| [Optional: live Santa feed](../tutorial/requirements/optional-live-feed.md) | Opt-in adapter for the documented n8n `/api/info` feed: live position, current and next stop, and progress. The feed has no full route list, so the 001 route and the ISS demo stay as they are and remain the default; tests never use the network. |
| [004: ISS close pass](../tutorial/requirements/004-iss-close-pass.md) | Show a fictional ISS track generated around the loaded route. As demo time advances, the alert appears within 1,000 km of Santa and clears beyond that. This is ground distance, not altitude or a physical collision. The close pass is staged: real ISS positions ([wheretheiss.at](https://wheretheiss.at/w/developer)) at the route's arrival times come no closer than 1,101.6 km (Hobart). No live data is required. |

Apply the [play-agent loop](../tutorial/README.md#the-loop) to every card: analyse, split if needed, develop as an experienced engineer, test, get senior code review, launch and verify in a browser, then accept or redirect. In Part 5, choose one or more roles to use in Part 6: [UX/UI designer](../tutorial/roles/ux-ui-designer.md), [gitmoji commits](../tutorial/roles/gitmoji-commits.md), or [QA/test engineer](../tutorial/roles/qa-test-engineer.md).

## Authoring order

The slides, tutorial guide, cards, and starter are in the repository. Rehearse the workshop before running it with participants.

1. Use the [starter on `main`](../tutorial/README.md#starter-on-main): React, TypeScript, and Vite with a bundled map, shared position contract, a tested Google route adapter with an offline fallback route, a fictional ISS demo, a ground-distance helper, and test tooling. It leaves the features for participants to implement.
2. Prepare the [fallback checkpoint branches](../tutorial/README.md#fallback-checkpoints) and stage the chosen customizations before the event.
3. Rehearse from a fresh checkout with two sessions and a stopwatch. If integration exceeds the six minutes set aside in Part 6, simplify the starter or use the tracking checkpoint.
