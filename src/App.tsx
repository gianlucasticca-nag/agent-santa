import type { SantaPosition } from './contracts/position'
import { useRoute } from './data/use-route'
import { NextStop, usePlayback } from './features/playback/playback'
import { RouteOverview, RouteSource, routeMarkers } from './features/route-overview/RouteOverview'
import { SantaMap } from './features/santa-marker/SantaMap'
import { WorldMap } from './map/WorldMap'

// Mounted only after the route has loaded, so playback starts from the loaded stops.
function Tracker({ stops }: { stops: readonly SantaPosition[] }) {
  const clock = usePlayback(stops)
  return (
    <>
      <SantaMap markers={routeMarkers(stops)} position={clock.position} />
      <NextStop atEnd={clock.atEnd} next={clock.next} />
      <RouteOverview stops={stops} />
    </>
  )
}

export function App() {
  const loaded = useRoute()
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with a bundled offline map.</p>
      {loaded ? (
        <>
          <RouteSource loaded={loaded} />
          <Tracker stops={loaded.stops} />
        </>
      ) : (
        <>
          <p>Loading Santa's route…</p>
          <WorldMap markers={[]} />
        </>
      )}
    </main>
  )
}
