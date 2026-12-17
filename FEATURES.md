# Accepted features

## 001 — Show Santa's route

- Card: [001](tutorial/requirements/001-santa-route.md)
- Rehearsal evidence: three automated tests passed. Chromium showed all four fixture stops in order, UTC times, and one map marker per stop at desktop and mobile widths.

## 002 — Play back Santa's route

- Card: [002](tutorial/requirements/002-route-playback.md)
- Rehearsal evidence: fixture-time tests passed for exact arrivals, between arrivals, and both endpoints. In Chromium, Next stop advanced through the route and disabled at Cape Town.

## 003 — Show Santa on the map

- Card: [003](tutorial/requirements/003-santa-marker.md)
- Rehearsal evidence: the QA browser test failed before implementation and passed afterward. The integrated browser check confirmed the marker moved and its label changed without a reload, while all route stops stayed visible.

## 004 — Show the ISS and alert on a close pass

- Card: [004](tutorial/requirements/004-iss-close-pass.md)
- Rehearsal evidence: Chromium showed the ISS and announced the visual state via a live status region. At Oslo it displayed 993 km; advancing to Cairo cleared the region. The browser check asserted live-region text, not spoken screen-reader output.
