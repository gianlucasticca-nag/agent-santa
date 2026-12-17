# Accepted features

## 001 — Show Santa's route

- Card: [001](tutorial/requirements/001-santa-route.md)
- Check: `npm test` (list text including UTC arrival times, marker kinds), `npm run build`, senior review of the diff, `webapp-testing` launch and browser check.
- Evidence: review approved after one redirect (the test ignored arrival times). Browser check passed: four stops in order with UTC times, green start circle, grey stops, end square; no console errors except the ignored favicon 404, no failed requests.
- Accepted by: rehearsal team, 2026-12-17
