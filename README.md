# agent-santa
Team workshop for learning the GitHub Copilot app by building a Santa tracker

[Tutorial guide](tutorial/README.md) · [Workshop proposal](docs/workshop-proposal.md)

Fork or copy this repo for your team. `main` contains the starter; the worked
solution lives on the [checkpoint branches](tutorial/README.md#fallback-checkpoints).

Use Node.js 22.12+ (or a newer supported LTS release):

```sh
npm ci
npm run dev
```

The map uses bundled Natural Earth data from [world-atlas](https://github.com/topojson/world-atlas).
No map key is required. Santa's route is loaded at runtime from
[Google Santa Tracker's 2019 route file](https://firebasestorage.googleapis.com/v0/b/santa-tracker-firebase.appspot.com/o/route%2Fsanta_en.json?alt=media&2018b)
(a static snapshot, not live; usage terms unpublished, so it isn't stored here). If it can't be loaded,
the app uses a built-in offline route; add `?route=offline` to skip the network.
An [optional card](tutorial/requirements/optional-live-feed.md) adds the public n8n Santa feed as an opt-in live mode.
