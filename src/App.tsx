import { route } from './data/route'
import { closePassDistance, issAt } from './features/iss/closePass'
import { NextStop, usePlayback } from './features/playback/playback'
import { RouteOverview, routeMarkers } from './features/route-overview/RouteOverview'
import { SantaMap } from './features/santa-marker/SantaMap'

export function App() {
  const clock = usePlayback(route)
  const iss = issAt(clock.at)
  const closePassKm = closePassDistance(clock.position, iss)
  const markers = routeMarkers(route)
  if (iss) markers.push(iss)
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with fictional positions and an offline map.</p>
      <SantaMap markers={markers} position={clock.position} />
      <NextStop atEnd={clock.atEnd} next={clock.next} />
      <div role="status">
        {closePassKm !== undefined && <p>Close pass: ISS is {closePassKm} km from Santa</p>}
      </div>
      <RouteOverview stops={route} />
    </main>
  )
}
