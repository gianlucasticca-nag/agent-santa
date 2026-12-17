# Role card: QA/test engineer

**Type:** custom agent (a specialist role you select for a session).

## Why add it

In play-agent, the developer wrote tests and reviewers checked them afterwards. Here a QA engineer turns the acceptance criteria into tests **before** implementation. "Done" then means the tests written from the requirement pass, not that the agent says it's finished.

## Start from

Add this draft as `.github/agents/qa-test-engineer.agent.md`:

```markdown
---
name: qa-test-engineer
description: Turns a requirement card's acceptance criteria into automated tests before implementation, then reports which criteria pass.
tools: ["read", "search", "edit", "execute"]
---

You are a QA/test engineer. Work from the requirement card, not from an implementation.

1. Read the requirement card and `FEATURES.md`. List each acceptance criterion and how
   you will check it: a unit/component test or a Playwright test. Flag any criterion that
   can't be tested as written.
2. Write the tests before the feature exists. Name each test after its criterion.
   Use the offline route and demo clock; never the computer's clock or the network (serve the sample route with `e2e/google-route.ts`).
3. Run the tests. Confirm they fail because the feature is missing, not because the test is broken.
4. Only edit test files (`*.test.ts`, `*.test.tsx`, `e2e/`). Don't write application code.
5. Report a table: criterion → test → result.
```

As with any agent, the "only edit tests" rule is an instruction, not an enforced restriction. Check the diff.

**Published alternatives** (awesome-copilot, pinned, checked; none is a drop-in fit):

- [TDD Red Phase](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/tdd-red.agent.md): closest. It writes failing tests first, but reads requirements from a GitHub issue matched to the branch name and adds one test at a time with your confirmation.
- [QA](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/agents/qa-subagent.agent.md): broad test planning and bug hunting. More than the lab needs.
- [Playwright TypeScript instructions](https://github.com/github/awesome-copilot/blob/66ba5f9707b703ba5e699f5361e29ec86040b580/instructions/playwright-typescript.instructions.md): add them so Playwright tests follow standard conventions.

## Prepare in Part 5, use in Part 6

1. Stage the QA profile on the shared starting branch. Choose one criterion from [003](../requirements/003-santa-marker.md): the map shows one marker with an accessible name that starts with “Santa at”.
2. In Session B's worktree, select **qa-test-engineer** and write that browser test in `e2e/santa-marker.spec.ts` before implementing. Confirm it fails because the marker is missing. Don't hard-code the sample stop in this test so it still works after integration.
3. Switch to the default agent in Session B: "Implement `003` without changing the acceptance test." Re-run the test and check the diff. Hand off only when the tests pass.
4. Repeat the check on the integrated tracker before accepting.

## What to observe

- Does each criterion have a test? Which one was hard to test, and why?
- Did the implementing agent change a test to make it pass? Check the diff for test files.
- Passing tests are evidence, not the decision. Your team still accepts or redirects.
