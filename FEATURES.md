# Accepted features

## 001 — Show Santa's route

- Card: [001](tutorial/requirements/001-santa-route.md)
- Check: `npm test` (list text including UTC arrival times, marker kinds), `npm run build`, senior review of the diff, `webapp-testing` launch and browser check.
- Evidence: review approved after one redirect (the test ignored arrival times). Browser check passed: four stops in order with UTC times, green start circle, grey stops, end square; no console errors except the ignored favicon 404, no failed requests.
- Accepted by: rehearsal team, 2026-12-17

## 002 — Play back Santa's route

- Card: [002](tutorial/requirements/002-route-playback.md)
- Check: `npm test` (exact arrivals, between arrivals, both endpoints on the fixture clock), `npm run build`, senior review of the diff.
- Evidence: review approved; one low finding applied (return the indexed stop rather than recomputing it from its time).
- Accepted by: rehearsal team, 2026-12-17

## 003 — Show Santa on the map

- Card: [003](tutorial/requirements/003-santa-marker.md)
- Check: QA browser test written first, `npm test`, `npm run build`, senior review, `webapp-testing` browser check.
- Evidence: the first review requested changes: the opaque Santa marker hid the stop he was visiting, and the browser test only checked visibility. Redirected: the starter now draws Santa as a ring, and the tests check Santa sits on the stop without covering it (a trial click fails on the old marker).
- Accepted by: rehearsal team, 2026-12-17

## Integration — Track Santa live

- Card: [Integrate 002 + 003](tutorial/requirements/integrate-002-003.md)
- Check: `npm test`, `npm run build`, `npm run test:e2e`, senior review, `webapp-testing` browser check.
- Evidence: the browser check stepped Next stop from Rovaniemi to Cape Town; the Santa ring and label moved each time without a reload, the start, stop and end markers stayed visible beneath it, and the button was disabled at Cape Town.
- Accepted by: rehearsal team, 2026-12-17

## 004 — Show the ISS and alert on a close pass

- Card: [004](tutorial/requirements/004-iss-close-pass.md)
- Check: `npm test` (distance rule and the rendered alert in `App.test.tsx`), `npm run build`, `npm run test:e2e`, senior review, `webapp-testing` browser check.
- Evidence: review approved; one low finding applied (`npm test` now covers the rendered alert, not only Playwright). Browser check: the ISS marker showed; at Oslo the status region read "Close pass: ISS is 993 km from Santa"; at Cairo it was empty. This checks live-region text, not spoken screen-reader output.
- Accepted by: rehearsal team, 2026-12-17
