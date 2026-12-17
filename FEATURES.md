# Accepted features

## 001 — Show Santa's route

- Card: [001](tutorial/requirements/001-santa-route.md)
- Check: `npm test` (list text with day and UTC time, marker kinds), `npm run test:e2e` (served Google-shaped sample, simulated outage, `?route=offline`), `npm run build`, senior review, `webapp-testing` launch and browser check.
- Evidence: review approved after one redirect (the test ignored arrival times). Browser check against the real Google file: source line "2019 snapshot (12 of 419 stops). Not live.", 12 stops from Santa's Village (24 Dec 10:00 UTC) to Hilo (25 Dec 10:51 UTC), distinct start and end markers. With `?route=offline`: the offline source line and the four fictional stops. No console errors except the ignored favicon 404.
- Accepted by: rehearsal team, 2026-12-17
