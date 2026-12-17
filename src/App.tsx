import type { SantaPosition } from './contracts/position'
import { issDemoFor } from './data/iss'
import { useRoute } from './data/use-route'
import { closePassDistance, issAt } from './features/iss/closePass'
import { NextStop, usePlayback } from './features/playback/playback'
import { RouteOverview, RouteSource, routeMarkers } from './features/route-overview/RouteOverview'
import { SantaMap } from './features/santa-marker/SantaMap'
import { WorldMap } from './map/WorldMap'

// Mounted only after the route has loaded, so playback and the ISS demo use the loaded stops.
function Tracker({ stops }: { stops: readonly SantaPosition[] }) {
  const clock = usePlayback(stops)
  const iss = issAt(issDemoFor(stops).track, clock.at)
  const closePassKm = closePassDistance(clock.position, iss)
  const markers = routeMarkers(stops)
  if (iss) markers.push(iss)
  return (
    <>
      <SantaMap markers={markers} position={clock.position} />
      <NextStop atEnd={clock.atEnd} next={clock.next} />
      <div role="status">
        {closePassKm !== undefined && <p>Close pass (fictional ISS demo): ISS is {closePassKm} km from Santa</p>}
      </div>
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
