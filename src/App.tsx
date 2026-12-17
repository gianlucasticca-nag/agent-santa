import { route } from './data/route'
import { NextStop, usePlayback } from './features/playback/playback'
import { RouteOverview, routeMarkers } from './features/route-overview/RouteOverview'
import { SantaMap } from './features/santa-marker/SantaMap'

export function App() {
  const clock = usePlayback(route)
  return (
    <main>
      <h1>Where's Santa?</h1>
      <p>Workshop demo with fictional positions and an offline map.</p>
      <SantaMap markers={routeMarkers(route)} position={clock.position} />
      <NextStop atEnd={clock.atEnd} next={clock.next} />
      <RouteOverview stops={route} />
    </main>
  )
}
