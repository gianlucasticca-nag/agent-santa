# Accepted features

## 001 — Show Santa's route

- Card: [001](tutorial/requirements/001-santa-route.md)
- Check: `npm test` (list text with day and UTC time, marker kinds), `npm run test:e2e` (served Google-shaped sample, simulated outage, `?route=offline`), `npm run build`, senior review, `webapp-testing` launch and browser check.
- Evidence: review approved after one redirect (the test ignored arrival times). Browser check against the real Google file: source line "2019 snapshot (12 of 419 stops). Not live.", 12 stops from Santa's Village (24 Dec 10:00 UTC) to Hilo (25 Dec 10:51 UTC), distinct start and end markers. With `?route=offline`: the offline source line and the four fictional stops. No console errors except the ignored favicon 404.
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
- Evidence: on the real Google 2019 sample, the browser check stepped Next stop from Santa's Village to Hilo (11 clicks); the Santa ring and label moved each time without a reload, the route markers stayed visible beneath it, and the button was disabled at Hilo. The same check passed with `?route=offline` (Rovaniemi to Cape Town).
- Accepted by: rehearsal team, 2026-12-17

## 004 — Show the ISS and alert on a close pass

- Card: [004](tutorial/requirements/004-iss-close-pass.md)
- Check: `npm test` (distance rule and the rendered alert in `App.test.tsx` with a stubbed `fetch`), `npm run build`, `npm run test:e2e`, senior review, `webapp-testing` browser check.
- Evidence: the ISS track is the starter's **fictional** demo built around the loaded stops, not a real ISS pass. On the real Google 2019 sample, the browser check showed "Close pass (fictional ISS demo): ISS is 890 km from Santa" at Cairns and an empty status at Manila. With the offline route it showed the same alert at Oslo and cleared it at Cairo. This checks live-region text, not spoken screen-reader output.
- Accepted by: rehearsal team, 2026-12-17
